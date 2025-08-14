import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-4">
      <Link to="/employees">Employees</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/leaves">Leaves</Link>
      <Link to="/apply-leave">Apply Leave</Link>
    </nav>
  );
}
