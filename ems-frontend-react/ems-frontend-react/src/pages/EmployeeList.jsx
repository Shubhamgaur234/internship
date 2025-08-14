import { useEffect, useState } from 'react';
import api from '../api/axiosInstance';

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    api.get('/employees').then(res => setEmployees(res.data.data));
  }, []);

  return (
    <div>
      <h2 className="text-xl mb-4">Employee List</h2>
      <table className="table-auto border-collapse border border-gray-400">
        <thead>
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp._id}>
              <td className="border p-2">{emp.user.name}</td>
              <td className="border p-2">{emp.user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
