import type { KnipConfig } from 'knip';

export default {
  ignoreWorkspaces: ['tests/fixtures/*'],
  workspaces: {
    '.': { entry: ['eslint-doc-generator.config.ts'] },
  },
} satisfies KnipConfig;
