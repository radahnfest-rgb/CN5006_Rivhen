import createPrompt from 'prompt-sync';
import { operate } from './arithmetic.js';

const ask = createPrompt({ sigint: true });
const [operation, ...inputs] = process.argv.slice(2);

try {
  const symbol = operation ?? ask('Operator: ').trim();
  const operands = operation ? inputs : ask('Numbers, separated by spaces: ').trim().split(/\s+/);
  console.log(`${operands.join(' ' + symbol + ' ')} = ${operate(symbol, operands)}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
