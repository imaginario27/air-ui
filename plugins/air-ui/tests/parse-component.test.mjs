import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { findComponent, listComponents, parseComponentFile, parseComponentSource } from '../servers/local/lib/parse-component.mjs'
import { parseEnums, parseEnumsFromSource } from '../servers/local/lib/parse-enums.mjs'
import { DS_ROOT } from './helpers.mjs'

const enums = new Map(
    parseEnumsFromSource(`export enum Tone { SOFT = 'soft', BOLD = 'bold' }`).map((item) => [item.name, item]),
)

describe('parseComponentSource', () => {
    const source = `
<template>
    <div>
        <slot />
        <slot name="footer" :close="close" />
        <slot name="footer" :open="open" />
        <slot :name="dynamicName" />
    </div>
</template>

<script setup lang="ts">
// defineProps({ ignored: String })
const props = defineProps({
    tone: {
        type: String as PropType<Tone>,
        default: Tone.SOFT,
        validator: (value: Tone) => Object.values(Tone).includes(value),
    },
    mode: {
        type: String as PropType<'a' | 'b'>,
        default: 'a',
        validator: (value: string) => ['a', 'b'].includes(value),
    },
    label: String as PropType<string>,
    size: { type: [Number, String] as PropType<number | string>, default: 16 },
    items: { type: Array as PropType<Record<string, number>[]>, default: () => [] },
    open: { type: Boolean, required: true },
})
const emit = defineEmits(['click', 'update:modelValue'])
</script>`

    const api = parseComponentSource(source, enums)
    const prop = (name) => api.props.find((item) => item.name === name)

    it('reads props in source order', () => {
        assert.deepEqual(
            api.props.map((item) => item.name),
            ['tone', 'mode', 'label', 'size', 'items', 'open'],
        )
    })

    it('binds enum members for enum props', () => {
        assert.equal(prop('tone').enum, 'Tone')
        assert.deepEqual(prop('tone').options, [
            { member: 'Tone.SOFT', value: 'soft' },
            { member: 'Tone.BOLD', value: 'bold' },
        ])
        assert.equal(prop('tone').default, 'Tone.SOFT')
    })

    it('does not mark union literals as enums', () => {
        assert.equal(prop('mode').enum, undefined)
        assert.equal(prop('mode').type, "'a' | 'b'")
    })

    it('reads shorthand, union constructors, generics and required', () => {
        assert.equal(prop('label').type, 'string')
        assert.equal(prop('size').type, 'number | string')
        assert.equal(prop('items').type, 'Record<string, number>[]')
        assert.equal(prop('items').default, '() => []')
        assert.equal(prop('open').type, 'boolean')
        assert.equal(prop('open').required, true)
    })

    it('reads emits and merges slot scopes', () => {
        assert.deepEqual(api.emits, ['click', 'update:modelValue'])
        assert.deepEqual(api.slots, [
            { name: 'default' },
            { name: 'footer', scope: ['close', 'open'] },
            { name: '(dynamic)' },
        ])
    })
})

describe('parseComponentSource emits', () => {
    it('reads the type-only forms', () => {
        const call = parseComponentSource(`<script setup>\nconst emit = defineEmits<(e: 'toggle', value: boolean) => void>()\n</script>`, enums)
        const object = parseComponentSource(`<script setup>\nconst emit = defineEmits<{ (e: 'a'): void; (e: 'b', v: string): void }>()\n</script>`, enums)
        const named = parseComponentSource(`<script setup>\nconst emit = defineEmits<{ change: [value: string] }>()\n</script>`, enums)

        assert.deepEqual(call.emits, ['toggle'])
        assert.deepEqual(object.emits, ['a', 'b'])
        assert.deepEqual(named.emits, ['change'])
    })
})

describe('the published design system', () => {
    const dsEnums = parseEnums(DS_ROOT)
    const components = listComponents(DS_ROOT)
    const apis = components.map((component) => parseComponentFile(DS_ROOT, component, dsEnums))

    it('parses every component', () => {
        assert.ok(components.length > 150, `expected many components, found ${components.length}`)
        assert.equal(new Set(components.map((item) => item.name)).size, components.length, 'component names must be unique')
    })

    it('gives every prop a type', () => {
        const missing = apis.flatMap((api) => api.props.filter((prop) => !prop.type).map((prop) => `${api.name}.${prop.name}`))
        assert.deepEqual(missing, [])
    })

    it('attaches an enum to every prop validated with Object.values(<known enum>)', () => {
        const missing = []

        for (const [index, component] of components.entries()) {
            const source = readFileSync(join(DS_ROOT, 'components', component.file), 'utf8')
            const validated = [...source.matchAll(/validator:[^\n]*Object\.values\(\s*(\w+)\s*\)/g)].map((match) => match[1]).filter((name) => dsEnums.has(name))
            const attached = new Set(apis[index].props.map((prop) => prop.enum))

            for (const name of validated) if (!attached.has(name)) missing.push(`${component.name}: ${name}`)
        }

        assert.deepEqual(missing, [])
    })

    it('reads ActionButton like the documentation describes it', () => {
        const api = parseComponentFile(DS_ROOT, findComponent(DS_ROOT, 'action-button'), dsEnums)
        const styleType = api.props.find((prop) => prop.name === 'styleType')

        assert.equal(styleType.enum, 'ButtonStyleType')
        assert.ok(styleType.options.some((option) => option.member === 'ButtonStyleType.DELETE_FILLED'))
        assert.deepEqual(api.emits, ['click'])
    })

    it('finds components by kebab, Pascal or lowercase name', () => {
        for (const query of ['ActionButton', 'action-button', 'actionbutton', 'ActionButton.vue']) {
            assert.equal(findComponent(DS_ROOT, query)?.name, 'ActionButton')
        }
        assert.equal(findComponent(DS_ROOT, 'NoSuchComponent'), null)
    })
})
