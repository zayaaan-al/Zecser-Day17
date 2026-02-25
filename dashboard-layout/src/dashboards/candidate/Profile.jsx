import { useAuth } from "../../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="max-w-xl bg-white p-6 rounded-xl shadow-sm">
      <h2 className="text-xl font-semibold mb-6">Profile</h2>

      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-500">Name</p>
          <p className="font-medium">{user?.name || "Zayan"}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Role</p>
          <p className="font-medium capitalize">{user?.role || "Candidate"}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Email</p>
          <p className="font-medium">zayan@example.com</p>
        </div>
      </div>
    </div>
  );
}