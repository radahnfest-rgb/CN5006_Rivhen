import createPrompt from 'prompt-sync';
import { numericValue } from './arithmetic.js';
import student from '../student.json' with { type: 'json' };

const prompt = createPrompt({ sigint: true });
const [inputName, inputNumber] = process.argv.slice(2);

try {
  const name = inputName ?? prompt('Name: ');
  const number = numericValue(inputNumber ?? prompt('Number: '));
  const [a, b] = [5, 3];
  console.log(`${student.name} (${student.id})`);
  console.log('This is my first program');
  console.log('Welcome, John. Your monthly salary is 500000.');
  console.log(`The sum of ${a} and ${b} is ${a + b}.`);
  if (number === 0) console.log(`${name}, input zero recorded.`);
  else console.log(`${name}, ${number} is ${number > 0 ? 'positive' : 'negative'}.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
