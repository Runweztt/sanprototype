import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import courses from "../Data/courses.js";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function Course() {
  const q = useQuery();
  const role = q.get("role");
  const slug = q.get("course");
  const navigate = useNavigate();

  const course = useMemo(() => {
    if (!role || !slug) return null;
    return courses[role]?.find((c) => c.slug === slug) || null;
  }, [role, slug]);

  const [completed, setCompleted] = useState(
    course ? new Array(course.modules.length).fill(false) : []
  );

  if (!course) {
    return (
      <div className="p-8">
        Course not found.  
        <a href="/elab" className="text-blue-600"> Go back</a>
      </div>
    );
  }

  const toggle = (i) => {
    setCompleted((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  };

  const progress = Math.round(
    (completed.filter(Boolean).length / completed.length) * 100
  );

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white rounded-xl shadow">

      <h1 className="text-2xl font-bold">{course.title}</h1>
      <p className="text-gray-600 text-sm">{course.duration}</p>

      <div className="mt-6 mb-4">
        <div className="text-sm mb-2">Progress: {progress}%</div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-blue-700 h-3 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-3 mt-6">
        {course.modules.map((m, i) => (
          <label
            key={i}
            className="flex gap-3 p-4 rounded border cursor-pointer"
          >
            <input
              type="checkbox"
              checked={completed[i]}
              onChange={() => toggle(i)}
            />
            <div>
              <div className="font-medium">{m}</div>
              <div className="text-xs text-gray-600">Module {i + 1}</div>
            </div>
          </label>
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => navigate(`/elab`)}
          className="text-gray-700 underline ml-auto"
        >
          Back
        </button>
      </div>
    </div>
  );
}
