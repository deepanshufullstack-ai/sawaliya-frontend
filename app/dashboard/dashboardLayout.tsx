"use client";

import { useState } from "react";
import {
  Bell,
  ChevronDown,
  Eye,
  LayoutDashboard,
  Menu,
  UserPlus,
  Users,
  CheckCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [borrowerOpen, setBorrowerOpen] = useState(false);

  const router = useRouter();

  return (
    <>
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left Section */}
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="flex items-center justify-center w-10 h-10 bg-amber-500 rounded-lg">
                <span className="text-white text-lg font-semibold tracking-tight">
                  GL
                </span>
              </div>
              <span className="text-xl font-semibold text-gray-900 tracking-tight">
                Gold Loan
              </span>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
                <Bell className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                  alt="User"
                  className="w-9 h-9 rounded-full"
                />
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">John Doe</p>
                  <p className="text-xs text-gray-500">Admin</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main layout */}
      <div className="flex">
        {/* Sidebar */}
        <aside
          id="sidebar"
          className={`fixed lg:sticky top-16 left-0 z-30 w-64 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 transform transition-transform duration-200 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <nav className="p-4 space-y-1">
            <button
              onClick={() => router.push("/dashboard")}
              className="nav-item w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-left"
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Overview</span>
            </button>

            {/* Borrower Dropdown */}
            <div className="relative">
              <button
                className={`nav-item w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-all text-left font-medium ${
                  borrowerOpen
                    ? "text-gray-900 bg-gray-100"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
                onClick={() => setBorrowerOpen(!borrowerOpen)}
              >
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5" />
                  <span>Borrower</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    borrowerOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {borrowerOpen && (
                <div className="mt-1 space-y-1">
                  <button
                    onClick={() => router.push("/dashboard/add-borrower")}
                    className="dropdown-item w-full flex items-center gap-3 px-4 py-2.5 pl-12 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-left text-sm"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Add Borrower</span>
                  </button>
                  <button
                    onClick={() => router.push("/dashboard/view-borrower")}
                    className="dropdown-item w-full flex items-center gap-3 px-4 py-2.5 pl-12 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-left text-sm"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Borrower</span>
                  </button>
                  <button
                    onClick={() => router.push("/dashboard/approvals")}
                    className="dropdown-item w-full flex items-center gap-3 px-4 py-2.5 pl-12 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-left text-sm"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Approvals</span>
                  </button>
                </div>
              )}
            </div>
          </nav>
        </aside>

        {/* Page Content */}
        <main className="flex-1 lg:ml-0 bg-gray-50 min-h-[calc(100vh-4rem)] p-6">
          {children}
        </main>
      </div>
    </>
  );
}
