import { useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import { employeeRequest, readEmployees } from './employeeClient.js';
import { useRequest } from '../app/queries.js';
import RequestStatus from '../app/RequestStatus.jsx';
import EmployeeCount from './EmployeeCount.jsx';

function EmployeeList() {
  const result = useRequest(readEmployees, '');
  return <section className="sheet"><h2>Roster</h2>
    <RequestStatus result={result} />
    {result.data?.length === 0 && <p>No employee records yet.</p>}
    {result.data?.length > 0 && <div className="table"><table>
      <thead><tr><th>Employee</th><th>Age</th><th>Gender</th><th>Salary</th></tr></thead>
      <tbody>{result.data.map(({ _id, name, age, gender, salary }) => <tr key={_id}><td>{name}</td><td>{age}</td><td>{gender}</td><td>£{salary.toFixed(2)}</td></tr>)}</tbody>
    </table></div>}
  </section>;
}

function EmployeeForm({ salaryOnly = false }) {
  const [notice, setNotice] = useState({});
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setNotice({ busy: true });
    const data = Object.fromEntries(new FormData(form));
    try {
      const result = salaryOnly
        ? await employeeRequest('/update-salary', { method: 'PUT', data })
        : await employeeRequest('', { method: 'POST', data });
      setNotice({ message: salaryOnly ? `Updated ${result.updated} of ${result.matched} matches.` : `Record created for ${result.name}.` });
      if (!salaryOnly) form.reset();
    } catch (error) {
      setNotice({ error: error.message });
    }
  }
  return <section className="sheet readable">
    <h2>{salaryOnly ? 'Set salary for a group' : 'Register an employee'}</h2>
    <form onSubmit={submit}>
      {!salaryOnly && <><label>Employee name<input name="name" required /></label><label>Age<input name="age" type="number" min="0" max="130" required /></label></>}
      <label>Gender<select name="gender" defaultValue="" required><option value="" disabled>Select gender</option><option>Female</option><option>Male</option><option>Other</option></select></label>
      <label>Salary (£)<input name="salary" type="number" min="0" step=".01" required /></label>
      <button disabled={notice.busy}>{salaryOnly ? 'Apply salary' : 'Create record'}</button>
    </form>
    {notice.message && <p role="status" className="output">{notice.message}</p>}
    {notice.error && <p role="alert" className="problem">{notice.error}</p>}
  </section>;
}

export default function Directory() {
  return <><h1>Employee directory</h1>
    <nav className="subnav" aria-label="Employee tools">
      <NavLink to="/directory" end>Roster</NavLink><NavLink to="/directory/new">Register</NavLink>
      <NavLink to="/directory/salary">Salary update</NavLink><NavLink to="/directory/count">Headcount</NavLink>
    </nav>
    <Routes>
      <Route index element={<EmployeeList />} />
      <Route path="new" element={<EmployeeForm key="create" />} />
      <Route path="salary" element={<EmployeeForm salaryOnly key="salary" />} />
      <Route path="count" element={<EmployeeCount />} />
    </Routes>
  </>;
}

