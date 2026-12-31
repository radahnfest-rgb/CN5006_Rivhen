import { useState } from 'react';

const asPrice = number => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(number);

export default function DiscountCalculator({ productName, price }) {
  const [quote, setQuote] = useState();
  function submit(event) {
    event.preventDefault();
    const percent = Number(new FormData(event.currentTarget).get('discount'));
    const discount = (price * percent) / 100;
    setQuote({ discount, total: price - discount });
  }

  return <section className="sheet">
    <h2>Discount for {productName}</h2>
    <p>Original price {asPrice(price)}</p>
    <form onSubmit={submit} onInput={() => setQuote(undefined)}>
      <label>Discount rate (%)<input name="discount" type="number" min="0" max="100" step=".01" required /></label>
      <button>Calculate Discount</button>
    </form>
    {quote && <output className="output">Discounted price {asPrice(quote.total)} · Savings {asPrice(quote.discount)}</output>}
  </section>;
}
