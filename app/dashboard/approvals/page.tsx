"use client";
import axios from "axios";
import { useEffect, useState } from "react";

export default function ApprovalsPage() {
  const [borrowers, setBorrowers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchBorrowers = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:4000/api/borrowers");
      setBorrowers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      setUpdatingId(id);
      await axios.patch(
        `http://localhost:4000/api/borrowers/${id}/status/${newStatus}`
      );
      await fetchBorrowers();
    } catch (err) {
      console.error("Failed to update status:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  useEffect(() => {
    fetchBorrowers();
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight mb-2">
          Loan Approvals
        </h1>
        <p className="text-gray-600">
          Review and approve pending loan applications
        </p>
      </div>

      <div className="space-y-4">
        {borrowers.length === 0 ? (
          <p className="text-gray-500">No borrower applications found.</p>
        ) : (
          borrowers.map((borrower) => (
            <div
              key={borrower.id}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={`http://localhost:4000/uploads/${borrower?.borrowerPhoto}`}
                    className="w-12 h-12 rounded-full"
                    alt={`${borrower.firstName} ${borrower.lastName}`}
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {borrower.firstName} {borrower.lastName}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Application ID: {borrower.id.slice(0, 6).toUpperCase()}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 text-xs font-medium rounded-full
                    ${
                      borrower.status === "approved"
                        ? "bg-green-100 text-green-800"
                        : borrower.status === "rejected"
                        ? "bg-red-100 text-red-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                >
                  {borrower.status.charAt(0).toUpperCase() +
                    borrower.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Date of Birth</p>
                  <p className="text-sm font-medium text-gray-900">
                    {borrower.dob}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Gender</p>
                  <p className="text-sm font-medium text-gray-900">
                    {borrower.gender}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Branch</p>
                  <p className="text-sm font-medium text-gray-900">
                    {borrower.branch}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Applied On</p>
                  <p className="text-sm font-medium text-gray-900">
                    {borrower.createdAt.split("T")[0]}
                  </p>
                </div>
              </div>

              {borrower.status !== "active" && (
                <div className="flex gap-3">
                  <button
                    disabled={updatingId === borrower.id}
                    onClick={() => handleStatusChange(borrower.id, "active")}
                    className={`flex-1 py-2.5 font-medium rounded-lg transition-colors ${
                      borrower.status === "approved"
                        ? "bg-green-400 text-white cursor-not-allowed"
                        : "bg-green-500 hover:bg-green-600 text-white"
                    }`}
                  >
                    {updatingId === borrower.id ? "Updating..." : "Active"}
                  </button>

                  <button
                    disabled={updatingId === borrower.id}
                    onClick={() => handleStatusChange(borrower.id, "reject")}
                    className={`flex-1 py-2.5 font-medium rounded-lg transition-colors ${
                      borrower.status === "rejected"
                        ? "border border-red-400 text-red-400 cursor-not-allowed"
                        : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {updatingId === borrower.id ? "Updating..." : "Reject"}
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
