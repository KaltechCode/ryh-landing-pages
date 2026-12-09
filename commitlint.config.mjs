/** @type {import('@commitlint/types').UserConfig} */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-empty': [2, 'never'],
    'scope-enum': [
      2,
      'always',
      [
        'coaching',
        'consultation',
        'media',
        'content',
        'ui',
        'styles',
        'sites',
        'api',
        'infra',
        'ci',
        'docs',
        'deps',
        'repo',
      ],
    ],
    'body-max-line-length': [2, 'always', 100],
  },
};
