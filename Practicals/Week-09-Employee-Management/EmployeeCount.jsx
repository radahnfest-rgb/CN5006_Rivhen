import { readEmployees } from './employeeClient.js';
import { useRequest } from '../app/queries.js';
import RequestStatus from '../app/RequestStatus.jsx';

export default function EmployeeCount() {
  const result = useRequest(readEmployees, '/count');
  return <section className="sheet readable">
    <h2>Recorded headcount</h2>
    <RequestStatus result={result} />
    {result.data && <output className="output" aria-live="polite">{result.data.count} employees</output>}
  </section>;
}
