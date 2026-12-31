export const operators = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => {
    if (b === 0) throw new RangeError('Cannot divide by zero.');
    return a / b;
  }
};

export function numericValue(text) {
  if (String(text ?? '').trim() === '') throw new TypeError('A number is required.');
  const value = Number(text);
  if (!Number.isFinite(value)) throw new TypeError('Enter a finite number.');
  return value;
}

export function operate(symbol, numbers) {
  if (!Object.hasOwn(operators, symbol)) throw new TypeError('Choose +, -, * or /.');
  if (numbers.length < 2) throw new TypeError('Enter at least two numbers.');
  const value = numbers.map(numericValue).reduce(operators[symbol]);
  if (!Number.isFinite(value)) throw new RangeError('The result is too large.');
  return value;
}
