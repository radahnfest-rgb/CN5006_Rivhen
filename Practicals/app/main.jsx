import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
import student from '../student.json';
import Components from '../Week-07-Components/Components.jsx';
import Hooks from '../Week-08-Hooks/Hooks.jsx';
import Directory from '../Week-09-Employee-Management/Directory.jsx';
import Library from '../Week-10-Online-Library/Library.jsx';
import Calculator from '../Week-11-Calculator/Calculator.jsx';
import './style.css';

const labs = [
  ['components', 'Components', 'VAT and discount'],
  ['hooks', 'Hooks', 'Click counts and weather signals'],
  ['directory', 'Employees', 'Directory, salary update and headcount'],
  ['shelf', 'Library', 'Catalogue maintenance with Axios'],
  ['calculator', 'Calculator', 'Four arithmetic operations']
];

function Index() {
  return <><h1>Practical labs</h1><div className="tiles">
    {labs.map(([path,label,summary]) => <Link to={'/'+path} className="tile" key={path}><strong>{label}</strong><span>{summary}</span></Link>)}
  </div></>;
}

function App() {
  return <div className="frame">
    <aside className="rail">
      <Link className="mark" to="/">CN5006</Link>
      <p>Lab Studio</p>
      <nav aria-label="Exercises">{labs.map(([path,label]) => <NavLink to={'/'+path} key={path}>{label}</NavLink>)}</nav>
      <small>{student.name}<br />{student.id}</small>
    </aside>
    <main>
      <Routes>
        <Route index element={<Index />} />
        <Route path="components" element={<Components />} />
        <Route path="hooks" element={<Hooks />} />
        <Route path="directory/*" element={<Directory />} />
        <Route path="shelf/*" element={<Library />} />
        <Route path="calculator" element={<Calculator />} />
        <Route path="*" element={<><h1>Page unavailable</h1><Link to="/">Open lab index</Link></>} />
      </Routes>
    </main>
  </div>;
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>);
