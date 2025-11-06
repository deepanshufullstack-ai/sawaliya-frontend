"use client";

import {
  ArrowLeft,
  Coins,
  Download,
  Edit,
  Folder,
  MapPin,
  Printer,
  Smartphone,
  User,
  UserCheck,
  Users,
} from "lucide-react";

interface ViewBorrowerPageProps {
  onBack: () => void;
  borrowerData?: any;
}

export const ViewBorrower = ({
  onBack,
  borrowerData,
}: ViewBorrowerPageProps) => {
  return (
    <div className=" p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">
            Borrower Details
          </h1>
          <p className="text-gray-600">
            Complete information about the borrower
          </p>
        </div>
      </div>

      {/* <!-- Borrower Profile --> */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <img
            src={`http://localhost:4000/uploads/${borrowerData?.borrowerPhoto}`}
            className="w-24 h-24 rounded-full border-2 border-gray-200"
            alt=""
          />
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
              <div>
                <h2
                  id="detail-name"
                  className="text-2xl font-semibold text-gray-900 tracking-tight mb-1"
                >
                  {borrowerData?.firstName} {borrowerData?.lastName}
                </h2>
                <p id="detail-id" className="text-sm text-gray-500">
                  Borrower ID: {borrowerData?.id}
                </p>
              </div>
              <span
                className={`px-3 py-1.5 text-sm font-medium rounded-full ${
                  borrowerData?.status === "Active"
                    ? "bg-green-100 text-green-800"
                    : borrowerData?.status === "Pending"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {borrowerData?.status}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Date of Birth</p>
                <p
                  id="detail-dob"
                  className="text-sm font-medium text-gray-900"
                >
                  {borrowerData?.dob}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Gender</p>
                <p
                  id="detail-gender"
                  className="text-sm font-medium text-gray-900"
                >
                  {borrowerData?.gender}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Branch</p>
                <p
                  id="detail-branch"
                  className="text-sm font-medium text-gray-900"
                >
                  {borrowerData?.branch}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* <!-- Contact Information --> */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-amber-600" />
            Contact Information
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">Mobile Number</p>
              <p
                id="detail-phone"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.mobile}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Alternate Number</p>
              <p
                id="detail-alt-phone"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.alternateMobile || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Aadhaar Number</p>
              <p
                id="detail-aadhaar"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.aadharNumber}
              </p>
            </div>
          </div>
        </div>

        {/* <!-- Personal Information --> */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-amber-600" />
            Personal Information
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">Occupation</p>
              <p
                id="detail-occupation"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.occupation}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Highest Education</p>
              <p
                id="detail-education"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.education}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Working Status</p>
              <p
                id="detail-working-status"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.workingStatus}
              </p>
            </div>
          </div>
        </div>

        {/* <!-- Address Details --> */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-amber-600" />
            Address Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">House No.</p>
              <p
                id="detail-house-no"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.houseNo}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Colony Name</p>
              <p
                id="detail-colony"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.colony}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Village Name</p>
              <p
                id="detail-village"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.village}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Tehsil</p>
              <p
                id="detail-tehsil"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.tehsil}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">District</p>
              <p
                id="detail-district"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.district}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">State</p>
              <p
                id="detail-state"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.state}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">City</p>
              <p id="detail-city" className="text-sm font-medium text-gray-900">
                {borrowerData?.city}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Country</p>
              <p
                id="detail-country"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.country}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Landmark</p>
              <p
                id="detail-landmark"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.landmark}
              </p>
            </div>
            <div className="md:col-span-3">
              <p className="text-xs text-gray-500 mb-1">Full Address</p>
              <p
                id="detail-address"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.fullAddress}
              </p>
            </div>
          </div>
        </div>

        {/* <!-- Family & Demographics --> */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-amber-600" />
            Family & Demographics
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">Family Members Count</p>
              <p
                id="detail-family-count"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.familyMembers}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Caste</p>
              <p
                id="detail-caste"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.caste}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Religion</p>
              <p
                id="detail-religion"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.religion}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">House Type</p>
              <p
                id="detail-house-type"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.houseType}
              </p>
            </div>
          </div>
        </div>

        {/* <!-- Loan & Credit Info --> */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-600" />
            Loan & Credit Information
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">Credit Score</p>
              <p
                id="detail-credit-score"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.creditScore}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Loan Officer</p>
              <p
                id="detail-loan-officer"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.loanOfficer}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Occupation Address</p>
              <p
                id="detail-occupation-address"
                className="text-sm font-medium text-gray-900"
              >
                {borrowerData?.occupationAddress}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Nominee Information --> */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-amber-600" />
          Nominee Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Nominee Full Name</p>
            <p
              id="detail-nominee-name"
              className="text-sm font-medium text-gray-900"
            >
              {borrowerData?.nomineeFullName}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Relation</p>
            <p
              id="detail-nominee-relation"
              className="text-sm font-medium text-gray-900"
            >
              {borrowerData?.relationWithBorrower}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Age</p>
            <p
              id="detail-nominee-age"
              className="text-sm font-medium text-gray-900"
            >
              {borrowerData?.nomineeAge}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Occupation</p>
            <p
              id="detail-nominee-occupation"
              className="text-sm font-medium text-gray-900"
            >
              {borrowerData?.nomineeOccupation}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Primary Mobile</p>
            <p
              id="detail-nominee-mobile"
              className="text-sm font-medium text-gray-900"
            >
              {borrowerData?.nomineePrimaryMobile}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Second Mobile</p>
            <p
              id="detail-nominee-mobile2"
              className="text-sm font-medium text-gray-900"
            >
              {borrowerData?.nomineeSecondMobile}
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs text-gray-500 mb-1">Home Address</p>
            <p
              id="detail-nominee-home"
              className="text-sm font-medium text-gray-900"
            >
              {borrowerData?.nomineeHomeAddress}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Landmark</p>
            <p
              id="detail-nominee-landmark"
              className="text-sm font-medium text-gray-900"
            >
              {borrowerData?.landmark}
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs text-gray-500 mb-1">Occupation Address</p>
            <p
              id="detail-nominee-occ-address"
              className="text-sm font-medium text-gray-900"
            >
              {borrowerData?.nomineeOccupationAddress}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Folder className="w-5 h-5 text-amber-600" />
          Borrower Documents
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {/* Photo */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.borrowerPhoto ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.borrowerPhoto}`}
                  alt="Photo"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i data-lucide="user" className="w-8 h-8 text-gray-400"></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              Photo
            </p>
          </div>

          {/* Aadhaar Front */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.aadhaarFront ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.aadhaarFront}`}
                  alt="Aadhaar Front"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i
                  data-lucide="credit-card"
                  className="w-8 h-8 text-gray-400"
                ></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              Aadhaar Front
            </p>
          </div>

          {/* Aadhaar Back */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.aadhaarBack ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.aadhaarBack}`}
                  alt="Aadhaar Back"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i
                  data-lucide="credit-card"
                  className="w-8 h-8 text-gray-400"
                ></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              Aadhaar Back
            </p>
          </div>

          {/* PAN Card */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.panCard ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.panCard}`}
                  alt="PAN Card"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i
                  data-lucide="file-text"
                  className="w-8 h-8 text-gray-400"
                ></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              PAN Card
            </p>
          </div>

          {/* Cheque */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.cancelledCheque ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.cancelledCheque}`}
                  alt="Cheque"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i data-lucide="receipt" className="w-8 h-8 text-gray-400"></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              Cheque
            </p>
          </div>

          {/* Voter ID */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.voterId ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.voterId}`}
                  alt="Voter ID"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i data-lucide="file" className="w-8 h-8 text-gray-400"></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              Voter ID
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Folder className="w-5 h-5 text-amber-600" />
          Nominee Documents
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {/* Photo */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.borrowerPhoto ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.nomineePhoto}`}
                  alt="Nominee Photo"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i data-lucide="user" className="w-8 h-8 text-gray-400"></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              Photo
            </p>
          </div>

          {/* Aadhaar Front */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.aadhaarFront ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.nomineeAadhaarFront}`}
                  alt="Nominee Aadhaar Front"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i
                  data-lucide="credit-card"
                  className="w-8 h-8 text-gray-400"
                ></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              Aadhaar Front
            </p>
          </div>

          {/* Aadhaar Back */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.aadhaarBack ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.nomineeAadhaarBack}`}
                  alt="Nominee Aadhaar Back"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i
                  data-lucide="credit-card"
                  className="w-8 h-8 text-gray-400"
                ></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              Aadhaar Back
            </p>
          </div>

          {/* PAN Card */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.panCard ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.nomineePanCard}`}
                  alt="Nominee PAN Card"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i
                  data-lucide="file-text"
                  className="w-8 h-8 text-gray-400"
                ></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              PAN Card
            </p>
          </div>

          {/* Cheque */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.cancelledCheque ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.nomineeCancelledCheque}`}
                  alt="Nominee Cancelled Cheque"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i data-lucide="receipt" className="w-8 h-8 text-gray-400"></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              Cheque
            </p>
          </div>

          {/* Voter ID */}
          <div className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
              {borrowerData?.voterId ? (
                <img
                  src={`http://localhost:4000/uploads/${borrowerData?.nomineeVoterId}`}
                  alt="Nominee Voter Id"
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <i data-lucide="file" className="w-8 h-8 text-gray-400"></i>
              )}
            </div>
            <p className="text-xs font-medium text-gray-900 text-center">
              Voter ID
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
