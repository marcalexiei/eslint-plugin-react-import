import type { KnipConfig } from 'knip';

export default {
  ignoreWorkspaces: ['tests/fixtures/*'],
  workspaces: {
    '.': { entry: ['.eslint-doc-generatorrc.ts'] },
  },
} satisfies KnipConfig;
