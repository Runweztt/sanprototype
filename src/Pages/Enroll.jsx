import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function Enroll() {
  const q = useQuery();
  const course = q.get("course") || "";
  const role = q.get("role") || "";
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  function onChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  function submit(e) {
    e.preventDefault();
    // Prototype: console log and redirect to course page or home
    console.log("Enroll:", { course, role, ...form });
    alert("Enrollment received (prototype). Redirecting to course...");
    navigate(`/course?role=${encodeURIComponent(role)}&course=${encodeURIComponent(course)}`);
  }

  return (
    <div className="pt-20 px-4">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">Enroll — {course}</h2>
        <p className="text-sm text-gray-600 mb-4">Role: {role}</p>

        <form onSubmit={submit} className="space-y-3">
          <input name="name" value={form.name} onChange={onChange} placeholder="Full name" required className="w-full border rounded px-3 py-2" />
          <input name="phone" value={form.phone} onChange={onChange} placeholder="Phone" required className="w-full border rounded px-3 py-2" />
          <input name="email" value={form.email} onChange={onChange} placeholder="Email" required className="w-full border rounded px-3 py-2" />
          <div className="flex justify-end">
            <button className="bg-[#0504aa] text-white px-4 py-2 rounded">Submit Enrollment</button>
          </div>
        </form>
      </div>
    </div>
  );
}
