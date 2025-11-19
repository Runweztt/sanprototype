import React from "react";
import { useLocation } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function StartBusiness() {
  const q = useQuery();
  const course = q.get("course");
  const role = q.get("role");

  return (
    <div className="pt-20 px-4">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-2">Start Your Business — Guidance</h2>
        <p className="text-sm text-gray-600 mb-4">Starter plan based on your course: {course}</p>

        <ol className="list-decimal ml-5 space-y-2">
          <li>Validate product-market fit with 5 customers this month.</li>
          <li>Create a simple online listing & set up mobile payments.</li>
          <li>Set pricing, costs and first 30-day cashflow.</li>
          <li>Build a micro-marketing plan: 3 posts/week + community outreach.</li>
          <li>Apply for micro-grants or join Sankofa Lab incubation.</li>
        </ol>

        <div className="mt-6 flex justify-end">
          <button onClick={() => alert("Open mentorship / incubator (prototype)")} className="bg-[#0504aa] text-white px-4 py-2 rounded">Request Mentor</button>
        </div>
      </div>
    </div>
  );
}
