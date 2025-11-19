import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";


import Home from "./Pages/Home";
import RoleSelection from "./Pages/JobPlacement";
import Elab from "./Pages/Elab";
import Course from "./Pages/Course";
import JobPlacement from "./Pages/JobPlacement";
import StartBusiness from "./Pages/StartBusiness";

export default function App() {
  return (
 <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/roles" element={<RoleSelection />} />
        <Route path="/elab" element={<Elab />} />
        <Route path="/course" element={<Course />} />
        <Route path="/jobs" element={<JobPlacement />} />
        <Route path="/start-business" element={<StartBusiness />} />
      </Routes>

  </div>
  );
}
