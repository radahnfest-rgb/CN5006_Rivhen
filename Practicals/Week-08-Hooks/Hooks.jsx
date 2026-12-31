import { useState } from 'react';
import WeatherMoodWidget from './WeatherMoodWidget.jsx';
import liked from './assets/like.png';
import loved from './assets/Love.png';
import sad from './assets/sad.png';
import happy from './assets/happy.png';

function ClickCounter() {
  const [clicks, setClicks] = useState(0);
  return <section className="sheet"><h2>Click counter</h2><button onClick={() => setClicks(n => n + 1)}>Record click · {clicks}</button></section>;
}

function EmojiCounter({ emotion, picture }) {
  const [tally, setTally] = useState(0);
  return <button className="emoji" onClick={() => setTally(n => n + 1)}><img src={picture} alt="" />{emotion} · {tally}</button>;
}

const reactions = [['Like', liked], ['Love', loved], ['Sad', sad], ['Happy', happy]];

export default function Hooks() {
  return <><h1>Count and react</h1><ClickCounter />
    <section className="sheet"><h2>Emoji counters</h2><div className="pills">
      {reactions.map(([emotion, picture]) => <EmojiCounter key={emotion} emotion={emotion} picture={picture} />)}
    </div></section>
    <h2>Weather moods</h2><section className="cluster">
      {['Sunny','Rainy','Cloudy'].map(condition => <WeatherMoodWidget key={condition} condition={condition} />)}
    </section>
  </>;
}
