/** @type {import('@commitlint/types').UserConfig} */
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Type must be one of the allowed values
    'type-enum': [
      2,
      'always',
      [
        'feat',     // New feature → bumps MINOR version
        'fix',      // Bug fix → bumps PATCH version
        'docs',     // Documentation only
        'style',    // Formatting, missing semicolons, etc. (no logic change)
        'refactor', // Code change that is neither a fix nor a feature
        'perf',     // Performance improvement → bumps PATCH
        'test',     // Adding or correcting tests
        'build',    // Changes to build system or dependencies
        'ci',       // CI/CD configuration changes
        'chore',    // Maintenance tasks (no production code change)
        'revert',   // Reverts a previous commit
      ],
    ],
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    'scope-case': [2, 'always', 'lower-case'],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],
    'subject-case': [2, 'always', 'lower-case'],
    'header-max-length': [2, 'always', 100],
    'body-leading-blank': [1, 'always'],
    'footer-leading-blank': [1, 'always'],
  },
};
