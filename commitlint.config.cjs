const AI_ATTRIBUTION = /co-authored-by:.*(claude|anthropic)|generated (with|by) .*claude|claude\.com\/claude-code/i

module.exports = {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        'no-ai-attribution': (parsed) => {
          const raw = parsed.raw || ''
          return [
            !AI_ATTRIBUTION.test(raw),
            'commit message must not include Claude/Anthropic attribution (Co-Authored-By, "Generated with Claude Code")',
          ]
        },
      },
    },
  ],
  rules: {
    'no-ai-attribution': [2, 'always'],
    'scope-empty': [2, 'never'],
    'scope-enum': [2, 'always', ['ds', 'utils', 'docs', 'root']],
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'chore', 'revert'],
    ],
  },
}
