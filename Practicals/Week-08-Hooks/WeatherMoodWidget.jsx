import { useEffect, useState } from 'react';

const icons = { Sunny: '☀️', Rainy: '🌦️', Cloudy: '☁️' };

export default function WeatherMoodWidget({ condition }) {
  const storageKey = 'weather-response-' + condition;
  const [responses, setResponses] = useState(() => Number(sessionStorage.getItem(storageKey) || 0));
  useEffect(() => {
    sessionStorage.setItem(storageKey, String(responses));
  }, [responses, storageKey]);

  return <article className="sheet">
    <div className="weather" aria-hidden="true">{icons[condition]}</div>
    <h2>{condition}</h2>
    <button onClick={() => setResponses(previous => previous + 1)}>{condition} mood · {responses}</button>
  </article>;
}
