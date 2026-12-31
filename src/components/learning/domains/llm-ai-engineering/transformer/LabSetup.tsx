import { CodeBlock } from '../../../code/CodeBlock';
import { useLearningMdxTheme } from '../../../learningMdxComponents';
import { labSetup } from './labCode';

/** Closed block at the top of a Code Lab with everything its cells rely on. `parts` are names from labCode.ts. */
export function LabSetup({ parts }: { parts: string }) {
  const { titles, code } = labSetup(parts);
  return <CodeBlock code={code} toggleLabel={`Chạy khối này trước, gồm ${titles.join(', ')}`} showLineNumbers themeClasses={useLearningMdxTheme()} />;
}
