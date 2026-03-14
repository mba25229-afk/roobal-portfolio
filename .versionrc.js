/** @type {import('standard-version').Config} */
module.exports = {
  // Tag prefix — every release tag is prefixed with "v": v1.0.0, v1.1.0, etc.
  tagPrefix: 'v',

  // Changelog sections — maps commit types to human-readable headings
  types: [
    { type: 'feat',     section: '✨ Features'          },
    { type: 'fix',      section: '🐛 Bug Fixes'         },
    { type: 'perf',     section: '⚡ Performance'        },
    { type: 'refactor', section: '♻️  Refactoring'       },
    { type: 'docs',     section: '📝 Documentation'     },
    { type: 'style',    section: '💄 Styles'            },
    { type: 'test',     section: '✅ Tests'              },
    { type: 'build',    section: '🏗️  Build System'     },
    { type: 'ci',       section: '👷 CI/CD'             },
    { type: 'chore',    hidden: true                    },
    { type: 'revert',   section: '⏪ Reverts'           },
  ],

  // Changelog output file
  infile: 'CHANGELOG.md',

  // Commit message template for the version bump commit
  releaseCommitMessageFormat: 'chore(release): {{currentTag}}',

  // Skip git hooks for the release commit itself
  skip: { tag: false },
};
