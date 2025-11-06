"use client";

import { ViewBorrower } from "@/app/components/viewBorrower";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ViewBorrowerPage() {
  const router = useRouter();
  const [borrowers, setBorrowers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedBorrower, setSelectedBorrower] = useState<any | null>(null);

  useEffect(() => {
    const fetchBorrowers = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/borrowers");
        if (!res.ok) throw new Error("Failed to fetch borrowers");
        const data = await res.json();
        setBorrowers(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBorrowers();
  }, []);

  if (error) return <p className="text-red-500 text-sm font-medium">{error}</p>;

  if (selectedBorrower) {
    return (
      <ViewBorrower
        onBack={() => setSelectedBorrower(null)}
        borrowerData={selectedBorrower}
      />
    );
  }

  const handleUpdate = (borrowerId: string) => {
    router.push(`view-borrower/${borrowerId}`);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight mb-2">
          View Borrowers
        </h1>
        <p className="text-gray-600">
          View and manage all registered borrowers
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading...</div>
        ) : borrowers.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No borrowers found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Borrower
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Gender
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {borrowers.map((borrower) => (
                  <tr key={borrower.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-amber-600 flex items-center justify-center">
                          <p className="text-white text-sm font-semibold tracking-tight">
                            {borrower.firstName.charAt(0).toUpperCase()}
                          </p>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">
                            {borrower.firstName}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <p className="text-sm text-gray-900">{borrower.gender}</p>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <p className="text-sm text-gray-900">{borrower.mobile}</p>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span
                        className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                          borrower.status === "Active"
                            ? "bg-green-100 text-green-800"
                            : borrower.status === "Pending"
                            ? "bg-blue-100 text-blue-800"
                            : borrower.status === "Completed"
                            ? "bg-gray-100 text-gray-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {borrower.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center space-x-4">
                      <button
                        onClick={() => setSelectedBorrower(borrower)}
                        className="text-amber-600 hover:text-amber-700 font-medium"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleUpdate(borrower.id)}
                        className="text-amber-600 hover:text-amber-700 font-medium"
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
