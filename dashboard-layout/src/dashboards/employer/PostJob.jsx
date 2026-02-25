import { useState } from "react";

export default function PostJob() {
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    type: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const isFormValid =
    formData.title.trim() &&
    formData.company.trim() &&
    formData.location.trim() &&
    formData.type.trim();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isFormValid) return;

    console.log("Job Posted:", formData);
    alert("Job Posted Successfully 🚀");

    // reset form
    setFormData({
      title: "",
      company: "",
      location: "",
      type: "",
    });
  };

  return (
    <div className="max-w-2xl bg-white p-6 rounded-2xl shadow-sm">
      <h2 className="text-xl font-semibold mb-6">Post Job</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Job Title"
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Company"
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Location"
          className="w-full border p-3 rounded-lg"
        />

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        >
          <option value="">Select Job Type</option>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Remote">Remote</option>
        </select>

        <button
          type="submit"
          disabled={!isFormValid}
          className={`w-full p-3 rounded-lg text-white transition ${
            isFormValid
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Post Job
        </button>

      </form>
    </div>
  );
}