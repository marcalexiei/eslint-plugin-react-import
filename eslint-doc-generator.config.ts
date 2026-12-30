import prettierConfig from '@marcalexiei/prettier-config';
import type { GenerateOptions } from 'eslint-doc-generator';
import { format } from 'prettier';
import type { Config } from 'prettier';

export default {
  postprocess: async (content): Promise<string> => {
    const config: Config = { parser: 'markdown', ...prettierConfig };
    return format(content, config);
  },
} satisfies GenerateOptions;
