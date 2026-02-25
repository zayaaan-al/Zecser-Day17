import OverviewCard from "../../components/OverviewCard";

export default function EmployerOverview() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <OverviewCard title="Active Jobs" value="12" />
      <OverviewCard title="Total Applicants" value="134" />
      <OverviewCard title="Shortlisted" value="28" />
    </div>
  );
}