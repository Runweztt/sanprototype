import React from "react";
import { useLocation } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function JobPlacement() {
  const q = useQuery();
  const course = q.get("course");
  const role = q.get("role");

  // Prototype: static list of placements
  const placements = [
    { company: "Local Fashion Hub", role: "Junior Tailor", location: "Enugu" },
    { company: "Digital Bazaar", role: "Content Assistant", location: "Lagos" },
    { company: "AgroLogix", role: "Data Assistant", location: "Abuja" },
  ];

  return (
    <div className="pt-20 px-4">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">Job Placements — Suggested</h2>
        <p className="text-sm text-gray-600 mb-4">Based on your course: {course} • role: {role}</p>

        <div className="grid gap-4">
          {placements.map((p, i) => (
            <div key={i} className="p-4 border rounded flex justify-between items-center">
              <div>
                <div className="font-semibold">{p.company}</div>
                <div className="text-sm text-gray-600">{p.role} • {p.location}</div>
              </div>
              <button className="bg-[#0504aa] text-white px-3 py-1 rounded" onClick={() => alert("Apply flow (prototype)")}>Apply</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
