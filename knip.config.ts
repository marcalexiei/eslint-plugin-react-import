import type { KnipConfig } from 'knip';

export default {
  ignoreWorkspaces: ['tests/fixtures/*'],
  workspaces: {
    '.': { entry: ['src/index.ts', '.eslint-doc-generatorrc.ts'] },
  },
} satisfies KnipConfig;
