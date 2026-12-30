import type { Linter } from 'eslint';

/** ESLint 10 dropped `nodeType`, so the snapshots leave it out for both majors. */
export function withoutNodeType(messages: Array<Linter.LintMessage>): Array<object> {
  return messages.map((message) => {
    const copy: Partial<Record<string, unknown>> = { ...message };
    delete copy.nodeType;
    return copy;
  });
}
