export default function Applicants() {
  const applicants = [
    { id: 1, name: "Rahul", job: "Frontend Developer", status: "Pending" },
    { id: 2, name: "Anjali", job: "React Developer", status: "Interview" },
    { id: 3, name: "Kiran", job: "UI Designer", status: "Rejected" },
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Applicants</h2>

      <div className="space-y-4">
        {applicants.map((a) => (
          <div
            key={a.id}
            className="bg-white p-4 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3"
          >
            <div>
              <h3 className="font-semibold">{a.name}</h3>
              <p className="text-sm text-gray-500">
                Applied for {a.job}
              </p>
            </div>

            <span
  className={`px-4 h-8 text-sm font-medium rounded-full flex items-center justify-center ${
    a.status === "Pending"
      ? "bg-yellow-100 text-yellow-700"
      : a.status === "Interview"
      ? "bg-blue-100 text-blue-700"
      : a.status === "Accepted"
      ? "bg-green-100 text-green-700"
      : a.status === "Rejected"
      ? "bg-red-100 text-red-700"
      : "bg-gray-100 text-gray-700"
  }`}
>
  {a.status}
</span>
          </div>
        ))}
      </div>
    </div>
  );
}