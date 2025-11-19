import { useState } from "react";
import { useNavigate } from "react-router-dom";
import courses from "../Data/courses.js";

export default function Elab() {
  const [selectedRole, setSelectedRole] = useState(null);
  const navigate = useNavigate();

  const roles = Object.keys(courses); // ["apprentice", "mentor", "sme"]

  return (
    <div className="p-8">

      {/* SELECT A ROLE */}
      {!selectedRole && (
        <div>
          <h1 className="text-3xl font-bold text-center mb-8">
            Choose a Program Pathway
          </h1>

          <div className="grid gap-6 max-w-xl mx-auto">
            {roles.map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className="p-6 text-lg bg-blue-600 text-white rounded-xl hover:bg-blue-700"
              >
                {role.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* SHOW COURSES */}
      {selectedRole && (
        <div>
          <button
            onClick={() => setSelectedRole(null)}
            className="text-blue-600 underline mb-6 block"
          >
            Back
          </button>

          <h2 className="text-2xl font-bold mb-6 capitalize">{selectedRole} Courses</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses[selectedRole].map((c, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-white shadow border"
              >
                <h3 className="font-bold text-lg">{c.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{c.duration}</p>

                <button
                  className="px-4 py-2 bg-blue-700 text-white rounded"
                  onClick={() =>
                    navigate(
                      `/course?role=${selectedRole}&course=${c.slug}`
                    )
                  }
                >
                  View Course
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
