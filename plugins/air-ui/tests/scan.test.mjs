import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { findClosing, splitKeyValue, splitTopLevel, stripComments } from '../servers/local/lib/scan.mjs'

describe('findClosing', () => {
    it('matches nested brackets', () => {
        const src = 'f({ a: [1, (2)], b: {} }) + 1'
        assert.equal(findClosing(src, 1), src.indexOf(')', src.indexOf('{}')))
    })

    it('ignores brackets inside strings, template literals and comments', () => {
        const src = "{ a: ')', b: `}`, /* } */ c: 1 // }\n}"
        assert.equal(findClosing(src, 0), src.length - 1)
    })

    it('returns -1 when the bracket is never closed', () => {
        assert.equal(findClosing('{ a: 1', 0), -1)
    })
})

describe('stripComments', () => {
    it('removes comments but keeps strings and line breaks', () => {
        const out = stripComments("const a = '// not a comment' // gone\n/* x\ny */ const b = 1")
        assert.match(out, /'\/\/ not a comment'/)
        assert.doesNotMatch(out, /gone/)
        assert.equal(out.split('\n').length, 3)
    })
})

describe('splitTopLevel', () => {
    it('does not split inside brackets, strings or generics', () => {
        const parts = splitTopLevel("a: Object as PropType<Record<string, number>>, b: [1, 2], c: 'x,y', d: () => [a, b]")
        assert.deepEqual(parts, [
            'a: Object as PropType<Record<string, number>>',
            'b: [1, 2]',
            "c: 'x,y'",
            'd: () => [a, b]',
        ])
    })

    it('drops empty entries from trailing commas', () => {
        assert.deepEqual(splitTopLevel('a, b,'), ['a', 'b'])
    })
})

describe('splitKeyValue', () => {
    it('reads identifier and quoted keys', () => {
        assert.deepEqual(splitKeyValue('size: String'), ['size', 'String'])
        assert.deepEqual(splitKeyValue("'update:x': [v]"), ['update:x', '[v]'])
    })

    it('returns null for spreads and shorthand', () => {
        assert.equal(splitKeyValue('...rest'), null)
        assert.equal(splitKeyValue('onlyName'), null)
    })
})
