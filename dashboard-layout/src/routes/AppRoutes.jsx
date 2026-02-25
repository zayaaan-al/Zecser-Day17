import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";

import EmployerOverview from "../dashboards/employer/EmployerOverview";

import CandidateOverview from "../dashboards/candidate/CandidateOverview";
import AppliedJobs from "../dashboards/candidate/AppliedJobs";
import Profile from "../dashboards/candidate/Profile";
import PostJob from "../dashboards/employer/PostJob";
import Applicants from "../dashboards/employer/Applicants";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Default Route */}
      <Route path="/" element={<Navigate to="/candidate" />} />

      <Route element={<DashboardLayout />}>

         {/* Employer */}
  <Route path="/employer" element={<EmployerOverview />} />
  <Route path="/employer/post-job" element={<PostJob />} />
  <Route path="/employer/applicants" element={<Applicants />} />

        {/* Candidate */}
        <Route path="/candidate" element={<CandidateOverview />} />
        <Route path="/candidate/applied" element={<AppliedJobs />} />
        <Route path="/candidate/profile" element={<Profile />} />

      </Route>

    </Routes>
  );
}