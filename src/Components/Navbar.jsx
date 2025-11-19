import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow px-6 py-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl text-blue-700">
        Sankofa-Lab
      </Link>

      <div className="flex gap-6">
        <Link to="/" className="text-gray-700 hover:text-blue-700">Home</Link>
        <Link to="/role-selection" className="text-gray-700 hover:text-blue-700">Start</Link>
      </div>
    </nav>
  );
}
