import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { buildEnumMap } from '../hooks/lib/enum-map.mjs'
import { checkAirUIImports } from '../hooks/rules/air-ui-imports.mjs'
import { checkColors } from '../hooks/rules/colors.mjs'
import { checkEnumLiterals } from '../hooks/rules/enum-literals.mjs'
import { DS_ROOT, UTILS_ROOT } from './helpers.mjs'

const HOOK = fileURLToPath(new URL('../hooks/check-airui.mjs', import.meta.url))
const SESSION_HOOK = fileURLToPath(new URL('../hooks/session-start.mjs', import.meta.url))

describe('colors rule', () => {
    for (const text of [
        'bg-red-500',
        'hover:text-gray-700/50',
        'text-white',
        'bg-black',
        'border-x-slate-200',
        'bg-[#fff]',
        'text-[rgb(0,0,0)]',
    ]) {
        it(`flags ${text}`, () => assert.equal(checkColors(`<div class="p-4 ${text}"/>`).length, 1))
    }

    it('accepts semantic tokens and non-color utilities', () => {
        const text =
            'bg-background-neutral-subtle text-text-neutral-on-filled bg-theme-neutral-950 border-border-danger text-icon-neutral-subtle text-sm border-2 rounded-button'
        assert.deepEqual(checkColors(`<div class="${text}"/>`), [])
    })
})

describe('imports rule', () => {
    it('flags value imports from the AirUI packages', () => {
        const findings = checkAirUIImports(
            `import ActionButton from '@imaginario27/air-ui-ds/components/buttons/ActionButton.vue'\nimport { trimText } from "@imaginario27/air-ui-utils"`,
        )
        assert.equal(findings.length, 2)
    })

    it('ignores type imports and other packages', () => {
        assert.deepEqual(
            checkAirUIImports(`import type { Foo } from '@imaginario27/air-ui-ds/models/types/foo'\nimport { ref } from 'vue'`),
            [],
        )
    })
})

describe('enum literals rule', () => {
    const enumMap = buildEnumMap(DS_ROOT)

    it('flags static and quoted bound literals, in PascalCase and kebab-case tags', () => {
        const findings = checkEnumLiterals(
            `<ActionButton styleType="delete-filled" :size="'md'" />\n<action-button style-type="neutral-outlined" />`,
            enumMap,
        )

        assert.deepEqual(findings.map((finding) => finding.message.match(/:\w+="[\w.]+"\.$/)[0]), [
            ':styleType="ButtonStyleType.DELETE_FILLED".',
            ':size="ButtonSize.MD".',
            ':styleType="ButtonStyleType.NEUTRAL_OUTLINED".',
        ])
    })

    it('accepts enum members, expressions, non-enum props and unknown values', () => {
        const text = `<ActionButton :styleType="ButtonStyleType.DELETE_FILLED" :size="size" type="submit" text="md" styleType="not-a-value" @click="() => a > b" />\n<Unknown styleType="delete-filled" />`

        assert.deepEqual(checkEnumLiterals(text, enumMap), [])
    })

    it('reads tags whose attributes contain ">"', () => {
        const findings = checkEnumLiterals(`<ActionButton :disabled="a > b" size="md" />`, enumMap)

        assert.equal(findings.length, 1)
        assert.match(findings[0].message, /ButtonSize\.MD/)
    })
})

describe('check-airui hook', () => {
    const project = mkdtempSync(join(tmpdir(), 'airui-hook-'))
    const plain = mkdtempSync(join(tmpdir(), 'airui-hook-plain-'))
    mkdirSync(join(project, 'app'))
    writeFileSync(join(project, 'package.json'), JSON.stringify({ dependencies: { '@imaginario27/air-ui-ds': '^1.0.0' } }))
    writeFileSync(join(plain, 'package.json'), JSON.stringify({ dependencies: { vue: '^3.0.0' } }))

    after(() => {
        rmSync(project, { recursive: true, force: true })
        rmSync(plain, { recursive: true, force: true })
    })

    const run = (script, input, cwd = project) =>
        spawnSync(process.execPath, [script], {
            input: typeof input === 'string' ? input : JSON.stringify(input),
            encoding: 'utf8',
            env: { ...process.env, AIRUI_DS_PATH: DS_ROOT, AIRUI_UTILS_PATH: UTILS_ROOT },
            cwd,
        })

    const write = (cwd, content, file = 'app/X.vue', tool = 'Write') => ({
        tool_name: tool,
        cwd,
        tool_input: tool === 'Write' ? { file_path: file, content } : { file_path: file, new_string: content },
    })

    it('asks Claude to fix every issue with exit code 2', () => {
        const result = run(HOOK, write(project, `<ActionButton styleType="delete-filled" class="bg-red-500" />`))

        assert.equal(result.status, 2)
        assert.match(result.stderr, /hardcoded colors: bg-red-500/)
        assert.match(result.stderr, /ButtonStyleType\.DELETE_FILLED/)
    })

    it('checks Edit and MultiEdit text too', () => {
        assert.equal(run(HOOK, write(project, 'text-white', 'app/X.vue', 'Edit')).status, 2)

        const multi = { tool_name: 'MultiEdit', cwd: project, tool_input: { file_path: 'app/X.vue', edits: [{ new_string: 'ok' }, { new_string: 'bg-[#000]' }] } }
        assert.equal(run(HOOK, multi).status, 2)
    })

    it('stays silent for clean code, other files, other projects and bad input', () => {
        assert.equal(run(HOOK, write(project, `<ActionButton :styleType="ButtonStyleType.DELETE_FILLED" />`)).status, 0)
        assert.equal(run(HOOK, write(project, 'bg-red-500', 'app/x.ts')).status, 0)
        assert.equal(run(HOOK, write(plain, 'bg-red-500'), plain).status, 0)
        assert.equal(run(HOOK, 'not json').status, 0)
    })

    it('reports the installed versions at session start, only in AirUI projects', () => {
        const withAirUI = run(SESSION_HOOK, { cwd: project })
        const context = JSON.parse(withAirUI.stdout).hookSpecificOutput

        assert.equal(context.hookEventName, 'SessionStart')
        assert.match(context.additionalContext, /@imaginario27\/air-ui-ds \d+\.\d+\.\d+/)
        assert.match(context.additionalContext, /get_installed_component_api/)

        assert.equal(run(SESSION_HOOK, { cwd: plain }, plain).stdout, '')
    })
})
