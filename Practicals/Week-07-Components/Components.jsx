import { useState } from 'react';
import student from '../student.json';
import DiscountCalculator from './DiscountCalculator.jsx';

export function Welcome({ name }) {
  return <p className="muted">Welcome, {name}.</p>;
}

export function Product({ productName, price }) {
  const [amount, setAmount] = useState(null);
  return <section className="sheet">
    <h2>VAT for {productName}</h2><p>Base price £{price.toFixed(2)}</p>
    <form onSubmit={event => {
      event.preventDefault();
      setAmount(price + price * Number(new FormData(event.currentTarget).get('vat')) / 100);
    }} onInput={() => setAmount(null)}>
      <label>VAT rate (%)<input name="vat" type="number" min="0" step=".01" required /></label>
      <button>Calculate VAT</button>
    </form>
    {amount !== null && <output className="output">Price with VAT £{amount.toFixed(2)}</output>}
  </section>;
}

export default function Components() {
  return <><h1>Price components</h1><Welcome name={student.name} />
    <div className="cluster"><Product productName="Laptop" price={625} /><DiscountCalculator productName="portable keyboard" price={80} /></div>
  </>;
}
