import OverviewCard from "../../components/OverviewCard";

export default function CandidateOverview() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <OverviewCard title="Applied Jobs" value="8" />
      <OverviewCard title="Interviews" value="2" />
      <OverviewCard title="Saved Jobs" value="5" />
    </div>
  );
}