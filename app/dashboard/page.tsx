"use client";

import {
  Users,
  CheckCircle,
  Clock,
  DollarSign,
  Check,
  UserPlus,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div id="overview-section" className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight mb-2">
          Dashboard Overview
        </h1>
        <p className="text-gray-600">
          Manage your gold loan applications and borrowers
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Borrowers */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-amber-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Borrowers</p>
          <p className="text-3xl font-semibold text-gray-900 tracking-tight">
            1,234
          </p>
        </div>

        {/* Active Loans */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Active Loans</p>
          <p className="text-3xl font-semibold text-gray-900 tracking-tight">
            856
          </p>
        </div>

        {/* Pending Loans */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Pending Loans</p>
          <p className="text-3xl font-semibold text-gray-900 tracking-tight">
            42
          </p>
        </div>

        {/* Total Disbursed */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Disbursed</p>
          <p className="text-3xl font-semibold text-gray-900 tracking-tight">
            ₹45L
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-gray-900 tracking-tight mb-4">
          Recent Activity
        </h2>

        <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-200">
          {/* Loan Approved */}
          <div className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Loan Approved
                  </p>
                  <p className="text-xs text-gray-500">
                    Ramesh Kumar - ₹50,000
                  </p>
                </div>
              </div>
              <span className="text-xs text-gray-500">2 hours ago</span>
            </div>
          </div>

          {/* New Borrower Added */}
          <div className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                  <UserPlus className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    New Borrower Added
                  </p>
                  <p className="text-xs text-gray-500">Priya Sharma</p>
                </div>
              </div>
              <span className="text-xs text-gray-500">5 hours ago</span>
            </div>
          </div>

          {/* Payment Received */}
          <div className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Payment Received
                  </p>
                  <p className="text-xs text-gray-500">
                    Suresh Patel - ₹15,000
                  </p>
                </div>
              </div>
              <span className="text-xs text-gray-500">1 day ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
