import { useState } from 'react';
import { operate, operators } from '../Week-01-JavaScript/arithmetic.js';

const empty = { entry: '0', pending: null, trail: '', mode: 'ready' };
const keys = ['Clear','/','7','8','9','*','4','5','6','-','1','2','3','+','0','.','='];

function finish(state) {
  const { first, operator } = state.pending;
  const trail = first + ' ' + operator + ' ' + state.entry + ' =';
  try {
    const result = operate(operator, [first, state.entry]);
    return { ...empty, trail, entry: String(Number(result.toPrecision(14))), mode: 'result' };
  } catch (error) { return { ...empty, trail, entry: error.message, mode: 'error' }; }
}

function enter(state, key) {
  if (key === 'Clear') return empty;
  if (key === '=') return state.pending && state.mode === 'typing' ? finish(state) : state;
  if (Object.hasOwn(operators, key)) {
    if (state.mode === 'error') return state;
    const working = state.pending && state.mode === 'typing' ? finish(state) : state;
    if (working.mode === 'error') return working;
    return { entry: working.entry, pending: { first: working.entry, operator: key }, trail: working.entry + ' ' + key, mode: 'waiting' };
  }
  const previous = state.mode === 'typing' ? state.entry : '0';
  if (key === '.' && previous.includes('.')) return state;
  const entry = previous === '0' && key !== '.' ? key : previous + key;
  return { ...state, entry, trail: state.pending ? state.trail : '', mode: 'typing' };
}

export default function Calculator() {
  const [state, setState] = useState(empty);
  return <><h1>Arithmetic calculator</h1><section className="sheet calculator" aria-label="Calculator">
    <div className="calc-display">
      <small>{state.trail}</small><div role="status" aria-label="Result">{state.entry}</div>
    </div>
    <div className="keys">{keys.map(key => <button key={key} className={key === 'Clear' ? 'span' : /^[0-9.]$/.test(key) ? 'digit' : ''} onClick={() => setState(current => enter(current,key))}>{key}</button>)}</div>
  </section></>;
}
