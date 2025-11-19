import React from "react";
import { Link } from "react-router-dom";
import { roles } from "../Data/courses.js";

export default function RoleSelection() {
  const roleKeys = Object.keys(roles); 
  // Example: ["fashion", "tech", "digital-marketing"]

  return (
    <div className="pt-24 px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Choose a Skill Path</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {roleKeys.map((role) => (
          <Link
            key={role}
            to={`/elab?role=${encodeURIComponent(role)}`}
            className="p-6 bg-white border rounded-xl shadow hover:bg-gray-50 transition"
          >
            <h2 className="text-xl font-semibold capitalize">{role.replace("-", " ")}</h2>
            <p className="text-gray-600 text-sm mt-2">
              {roles[role].length} available courses
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
