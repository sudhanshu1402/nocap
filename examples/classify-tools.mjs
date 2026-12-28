import assert from 'node:assert/strict';
import { classifyRisk } from '../dist/permission/riskClassifier.js';

for (const [tool, input, expected] of [
  ['Read', { file_path: 'notes.md' }, 'low'],
  ['Edit', { file_path: 'notes.md' }, 'medium'],
  ['Bash', { command: 'npm publish' }, 'high']
]) {
  const result = classifyRisk(tool, input);
  assert.equal(result.level, expected);
  console.log(tool, result.level, result.reason);
}
