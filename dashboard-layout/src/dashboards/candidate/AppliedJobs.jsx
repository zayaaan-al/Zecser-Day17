import OverviewCard from "../../components/OverviewCard";

export default function AppliedJobs() {
  const jobs = [
    { id: 1, title: "Frontend Developer", company: "TechCorp", status: "Pending" },
    { id: 2, title: "React Developer", company: "DevSolutions", status: "Interview" },
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Applied Jobs</h2>

      <div className="space-y-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white p-4 rounded-xl shadow-sm flex justify-between"
          >
            <div>
              <h3 className="font-semibold">{job.title}</h3>
              <p className="text-sm text-gray-500">{job.company}</p>
            </div>

          <span
  className={`px-4 h-8 text-sm font-medium rounded-full flex items-center justify-center ${
    job.status === "Pending"
      ? "bg-yellow-100 text-yellow-700"
      : job.status === "Interview"
      ? "bg-blue-100 text-blue-700"
      : job.status === "Accepted"
      ? "bg-green-100 text-green-700"
      : job.status === "Rejected"
      ? "bg-red-100 text-red-700"
      : "bg-gray-100 text-gray-700"
  }`}
>
  {job.status}
</span>
          </div>
        ))}
      </div>
    </div>
  );
}