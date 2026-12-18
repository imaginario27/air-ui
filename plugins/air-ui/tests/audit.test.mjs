import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { DS_ROOT, UTILS_ROOT } from './helpers.mjs'

const AUDIT = fileURLToPath(new URL('../bin/audit.mjs', import.meta.url))

describe('audit', () => {
    const project = mkdtempSync(join(tmpdir(), 'airui-audit-'))
    mkdirSync(join(project, 'app'))
    mkdirSync(join(project, 'node_modules', 'ignored'), { recursive: true })
    writeFileSync(join(project, 'package.json'), JSON.stringify({ dependencies: { '@imaginario27/air-ui-ds': '^1.0.0' } }))
    writeFileSync(
        join(project, 'app', 'Page.vue'),
        [
            '<template>',
            '  <button class="bg-red-500">Save</button>',
            '  <ActionButton styleType="delete-filled" />',
            '  <input type="checkbox" />',
            '</template>',
            '<script setup lang="ts">',
            "import ActionButton from '@imaginario27/air-ui-ds/components/buttons/ActionButton.vue'",
            'const trimText = (text: string) => text',
            '</script>',
        ].join('\r\n'),
    )
    writeFileSync(join(project, 'app', 'Clean.vue'), '<template><ActionButton :styleType="ButtonStyleType.DELETE_FILLED" /></template>')
    writeFileSync(join(project, 'node_modules', 'ignored', 'Skip.vue'), '<template><button class="bg-red-500" /></template>')

    after(() => rmSync(project, { recursive: true, force: true }))

    const report = JSON.parse(
        spawnSync(process.execPath, [AUDIT, project, '--json'], {
            encoding: 'utf8',
            env: { ...process.env, AIRUI_DS_PATH: DS_ROOT, AIRUI_UTILS_PATH: UTILS_ROOT },
        }).stdout,
    )

    it('scans project files only and reports the files with findings', () => {
        assert.equal(report.scanned, 2)
        assert.deepEqual(report.files.map((item) => item.file), ['app/Page.vue'])
    })

    it('counts every kind of finding', () => {
        assert.deepEqual(report.summary, {
            colors: 1,
            imports: 1,
            'enum-literals': 1,
            'native-elements': 2,
            'duplicated-helpers': 1,
        })
    })

    it('gives line numbers, also for files with CRLF line endings', () => {
        const byRule = (rule) => report.files[0].findings.find((finding) => finding.rule === rule)

        assert.deepEqual(byRule('colors').lines, [2])
        assert.deepEqual(byRule('enum-literals').lines, [3])
        assert.deepEqual(byRule('imports').lines, [7])
        assert.deepEqual(byRule('duplicated-helpers').lines, [8])
    })
})

describe('audit: component architecture', () => {
    const project = mkdtempSync(join(tmpdir(), 'airui-arch-'))
    writeFileSync(join(project, 'package.json'), JSON.stringify({ dependencies: { '@imaginario27/air-ui-ds': '^1.0.0' } }))
    writeFileSync(
        join(project, 'Bad.vue'),
        [
            '<template>',
            '  <Section>',
            '    <div>loose</div>',
            '  </Section>',
            '  <Card>',
            '    <p>loose</p>',
            '  </Card>',
            '  <Form>',
            '    <InputField id="a" />',
            '    <FormRow><InputField id="b" /></FormRow>',
            '  </Form>',
            '  <Table><TableRow /></Table>',
            '  <table><tr><td>x</td></tr></table>',
            '</template>',
        ].join('\n'),
    )
    writeFileSync(
        join(project, 'Good.vue'),
        [
            '<template>',
            '  <Section>',
            '    <SectionBody><div>ok</div></SectionBody>',
            '    <template v-if="x"><SectionFooter /></template>',
            '  </Section>',
            '  <Card><CardBody><p>ok</p></CardBody></Card>',
            '  <Form><FormRow><InputField id="a" /><SelectField id="b" /></FormRow></Form>',
            '  <TableWrapper><Table><TableHeader /><TableBody /></Table></TableWrapper>',
            '</template>',
        ].join('\n'),
    )

    after(() => rmSync(project, { recursive: true, force: true }))

    const report = JSON.parse(
        spawnSync(process.execPath, [AUDIT, project, '--json'], {
            encoding: 'utf8',
            env: { ...process.env, AIRUI_DS_PATH: DS_ROOT, AIRUI_UTILS_PATH: UTILS_ROOT },
        }).stdout,
    )

    it('reports only the file that breaks a structure', () => {
        assert.deepEqual(report.files.map((item) => item.file), ['Bad.vue'])
    })

    it('flags loose children, fields outside FormRow and raw table markup with their lines', () => {
        const lines = report.files[0].findings.filter((finding) => finding.rule === 'architecture').map((finding) => finding.lines[0])

        assert.deepEqual(lines, [3, 6, 9, 13, 12])
    })
})
