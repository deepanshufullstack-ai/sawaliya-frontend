"use client";

import { useEffect, useState } from "react";
import {
  Coins,
  IdCard,
  MapPin,
  Smartphone,
  Upload,
  User,
  Users,
} from "lucide-react";

import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useParams, useRouter } from "next/navigation";
import { validationSchemaForForm } from "@/app/schemas/schemas";

export default function UpdateBorrowerPage() {
  const { borrowerId: id } = useParams();
  const router = useRouter();
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [initialValues, setInitialValues] = useState<any | null>(null);

  const [previews, setPreviews] = useState({
    borrowerPhoto: initialValues?.borrowerPhoto,
    aadhaarFront: initialValues?.aadhaarFront,
    aadhaarBack: initialValues?.aadhaarBack,
    panCard: initialValues?.panCard,
    voterId: initialValues?.voterId,
    cancelledCheque: initialValues?.cancelledCheque,
    nomineePhoto: initialValues?.cancelledCheque,
    nomineeAadhaarFront: initialValues?.nomineeAadhaarFront,
    nomineeAadhaarBack: initialValues?.nomineeAadhaarBack,
    nomineePanCard: initialValues?.nomineePanCard,
    nomineeVoterId: initialValues?.nomineeVoterId,
    nomineeCancelledCheque: initialValues?.nomineeCancelledCheque,
  });

  useEffect(() => {
    if (!id) return;
    const fetchBorrower = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/borrowers/${id}`);
        if (!res.ok) throw new Error("Failed to fetch borrower data");
        const data = await res.json();
        setInitialValues(data);
        setPreviews(data);
      } catch (err) {
        console.error("Fetch Borrower Error:", err);
        setErrorMessage("");
      }
    };
    fetchBorrower();
  }, [id]);

  const handleUpdate = async (id: any, values: any, { resetForm }: any) => {
    try {
      const formData = new FormData();
      for (const key in values) {
        if (values[key]) formData.append(key, values[key]);
      }

      const res = await axios.put(
        `http://localhost:4000/api/borrowers/${id}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setSuccessMessage("Borrower updated successfully!");
      setErrorMessage("");
      resetForm();
      setPreviews({
        borrowerPhoto: "",
        aadhaarFront: "",
        aadhaarBack: "",
        panCard: "",
        voterId: "",
        cancelledCheque: "",
        nomineePhoto: "",
        nomineeAadhaarFront: "",
        nomineeAadhaarBack: "",
        nomineePanCard: "",
        nomineeVoterId: "",
        nomineeCancelledCheque: "",
      });

      router.push("/dashboard/view-borrower");
      console.log("Update Response:", res.data);
    } catch (error: any) {
      console.error("Update Error:", error);
      setErrorMessage(
        error.response?.data?.message || "Something went wrong while updating"
      );
      setSuccessMessage("");
    }
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: keyof typeof previews,
    setFieldValue: any
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setFieldValue(field, file);
      const previewURL = URL.createObjectURL(file);
      setPreviews((prev) => ({ ...prev, [field]: previewURL }));
    }
  };

  const deleteFile = (field: keyof typeof previews, setFieldValue: any) => {
    setFieldValue(field, null);
    setPreviews((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <div
      id="add-borrower-section"
      className="content-section p-4 sm:p-6 lg:p-8"
    >
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight mb-2">
          Add New Borrower
        </h1>
        <p className="text-gray-600">
          Register a new borrower to start the loan application process
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl">
        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={validationSchemaForForm}
          onSubmit={(values, formikHelpers) =>
            handleUpdate(id, values, formikHelpers)
          }
        >
          {({ setFieldValue, isSubmitting, resetForm }) => (
            <Form className="p-6">
              {/* Name Section */}
              {/* <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-amber-600" />
                  Name Section
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Title
                    </label>
                    <Field
                      as="select"
                      name="title"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="">Select title</option>
                      <option value="Mr">Mr</option>
                      <option value="Ms">Ms</option>
                      <option value="Mrs">Mrs</option>
                      <option value="Dr">Dr</option>
                    </Field>
                    <ErrorMessage
                      name="title"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  {["firstName", "middleName", "lastName"].map((field) => (
                    <div key={field}>
                      <label className="block text-sm font-medium mb-1">
                        {field === "firstName"
                          ? "First Name"
                          : field === "middleName"
                          ? "Middle Name"
                          : "Last Name"}
                      </label>
                      <Field
                        type="text"
                        name={field}
                        placeholder={`Enter ${field
                          .replace(/([A-Z])/g, " $1")
                          .toLowerCase()}`}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                      />
                      <ErrorMessage
                        name={field}
                        component="div"
                        className="text-red-500 text-xs mt-1"
                      />
                    </div>
                  ))}
                </div>
              </div> */}

              {/* Branch & Personal Info */}
              {/* <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <IdCard className="w-5 h-5 text-amber-600" />
                  Branch & Personal Info
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: "branch", type: "text", label: "Branch" },
                    { name: "gender", type: "select", label: "Gender" },
                    { name: "dob", type: "date", label: "Date of Birth" },
                    { name: "occupation", type: "text", label: "Occupation" },
                  ].map(({ name, type, label }) => (
                    <div key={name}>
                      <label className="block text-sm font-medium mb-1">
                        {label}
                      </label>
                      {type === "select" ? (
                        <Field
                          as="select"
                          name={name}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                        >
                          <option value="">Select gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </Field>
                      ) : (
                        <Field
                          type={type}
                          name={name}
                          placeholder={`Enter ${label.toLowerCase()}`}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                        />
                      )}
                      <ErrorMessage
                        name={name}
                        component="div"
                        className="text-red-500 text-xs mt-1"
                      />
                    </div>
                  ))}
                </div>
              </div> */}

              {/* Contact Id Info */}
              {/* <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-amber-600" />
                  Contact & ID Info
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Aadhar Number
                    </label>
                    <Field
                      type="text"
                      name="aadharNumber"
                      placeholder="XXXX XXXX XXXX"
                      maxLength={12}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="aadharNumber"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Highest Education
                    </label>
                    <Field
                      type="text"
                      name="education"
                      placeholder="Enter qualification"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="education"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Mobile
                    </label>
                    <Field
                      type="tel"
                      name="mobile"
                      placeholder="+91 98765 43210"
                      maxLength={10}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="mobile"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Alternate Number
                    </label>
                    <Field
                      type="tel"
                      name="alternateMobile"
                      placeholder="+91 91234 56789"
                      maxLength={10}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="alternateMobile"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>
                </div>
              </div> */}

              {/* Address Section */}
              {/* <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-amber-600" />
                  Address Section
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: "houseNo", label: "House No." },
                    { name: "colony", label: "Colony Name" },
                    { name: "village", label: "Village Name" },
                    { name: "tehsil", label: "Tehsil" },
                    { name: "district", label: "District" },
                    { name: "country", label: "Country" },
                    { name: "state", label: "State" },
                    { name: "city", label: "City" },
                  ].map(({ name, label }) => (
                    <div key={name}>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        {label}
                      </label>
                      <Field
                        type="text"
                        name={name}
                        placeholder={`Enter ${label.toLowerCase()}`}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                      />
                      <ErrorMessage
                        name={name}
                        component="p"
                        className="text-sm text-red-500 mt-1"
                      />
                    </div>
                  ))}

                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Full Address
                    </label>
                    <Field
                      as="textarea"
                      name="fullAddress"
                      placeholder="Enter full address"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="fullAddress"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Landmark
                    </label>
                    <Field
                      type="text"
                      name="landmark"
                      placeholder="Nearby landmark"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="landmark"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Distance To Village (km)
                    </label>
                    <Field
                      type="number"
                      name="distance"
                      placeholder="Enter distance"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="distance"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>
                </div>
              </div> */}

              {/* Family Demographics Section */}
              {/* <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-amber-600" />
                  Family & Demographics
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Family Members Count
                    </label>
                    <Field
                      type="number"
                      name="familyMembers"
                      placeholder="Enter number"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="familyMembers"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                 
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Working Status
                    </label>
                    <Field
                      as="select"
                      name="workingStatus"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="">Select status</option>
                      <option value="employed">Employed</option>
                      <option value="self">Self-employed</option>
                      <option value="unemployed">Unemployed</option>
                    </Field>
                    <ErrorMessage
                      name="workingStatus"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Caste
                    </label>
                    <Field
                      type="text"
                      name="caste"
                      placeholder="Enter caste"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="caste"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Religion
                    </label>
                    <Field
                      type="text"
                      name="religion"
                      placeholder="Enter religion"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="religion"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      House Type
                    </label>
                    <Field
                      as="select"
                      name="houseType"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    >
                      <option value="">Select type</option>
                      <option value="owned">Owned</option>
                      <option value="rented">Rented</option>
                      <option value="ancestral">Ancestral</option>
                    </Field>
                    <ErrorMessage
                      name="houseType"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>
                </div>
              </div> */}

              {/* Loan Occupation Section */}
              {/* <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Coins className="w-5 h-5 text-amber-600" />
                  Loan & Occupation Info
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Credit Score
                    </label>
                    <Field
                      type="number"
                      name="creditScore"
                      placeholder="Enter credit score"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="creditScore"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Loan Officer
                    </label>
                    <Field
                      type="text"
                      name="loanOfficer"
                      placeholder="Enter loan officer name"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="loanOfficer"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Occupation Address
                    </label>
                    <Field
                      as="textarea"
                      name="occupationAddress"
                      placeholder="Enter occupation address"
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="occupationAddress"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>

                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Borrower Description
                    </label>
                    <Field
                      as="textarea"
                      name="borrowerDescription"
                      placeholder="Describe borrower background"
                      rows={3}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="borrowerDescription"
                      component="p"
                      className="text-sm text-red-500 mt-1"
                    />
                  </div>
                </div>
              </div> */}

              {/* Upload Documents */}
              {/* <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Upload className="w-5 h-5 text-amber-600" />
                  Upload Documents
                </h4>

                {[
                  { key: "borrowerPhoto", label: "Borrower Photo" },
                  { key: "aadhaarFront", label: "Aadhaar Card - Front" },
                  { key: "aadhaarBack", label: "Aadhaar Card - Back" },
                  { key: "panCard", label: "PAN Card" },
                  { key: "voterId", label: "Voter ID" },
                  { key: "cancelledCheque", label: "Cancelled Cheque" },
                ].map(({ key, label }) => (
                  <div key={key} className="mb-6">
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      {label}
                    </label>

                    {previews[key as keyof typeof previews] && (
                      <div className="mb-3 relative inline-block">
                        <img
                          // src={previews[key as keyof typeof previews]}
                          src={`http://localhost:4000/uploads/${
                            previews[key as keyof typeof previews]
                          }`}
                          alt={`${label} preview`}
                          className="w-48 h-32 object-cover rounded-lg border"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            deleteFile(
                              key as keyof typeof previews,
                              setFieldValue
                            )
                          }
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center"
                        >
                          ✕
                        </button>
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                      onChange={(e) =>
                        handleFileUpload(
                          e,
                          key as keyof typeof previews,
                          setFieldValue
                        )
                      }
                    />
                    <ErrorMessage
                      name={key}
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>
                ))}
              </div> */}

              {/* Nominee Section */}
              {/* <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-amber-600" />
                  Nominee
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Nominee Full Name
                    </label>
                    <Field
                      type="text"
                      name="nomineeFullName"
                      placeholder="Enter full name"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="nomineeFullName"
                      component="p"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Relation With Borrower
                    </label>
                    <Field
                      type="text"
                      name="relationWithBorrower"
                      placeholder="Enter relation"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="relationWithBorrower"
                      component="p"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Age of Nominee
                    </label>
                    <Field
                      type="number"
                      name="nomineeAge"
                      placeholder="Enter age"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="nomineeAge"
                      component="p"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Occupation
                    </label>
                    <Field
                      type="text"
                      name="nomineeOccupation"
                      placeholder="Enter occupation"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="nomineeOccupation"
                      component="p"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Occupation Address
                    </label>
                    <Field
                      type="text"
                      name="nomineeOccupationAddress"
                      placeholder="Enter occupation address"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="nomineeOccupationAddress"
                      component="p"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Home Address
                    </label>
                    <Field
                      type="text"
                      name="nomineeHomeAddress"
                      placeholder="Enter home address"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="nomineeHomeAddress"
                      component="p"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Landmark
                    </label>
                    <Field
                      type="text"
                      name="nomineeLandmark"
                      placeholder="Enter landmark"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="nomineeLandmark"
                      component="p"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Primary Mobile
                    </label>
                    <Field
                      type="text"
                      name="nomineePrimaryMobile"
                      placeholder="Enter primary mobile number"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="nomineePrimaryMobile"
                      component="p"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>

                  
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Second Mobile
                    </label>
                    <Field
                      type="text"
                      name="nomineeSecondMobile"
                      placeholder="Enter secondary mobile number"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                    />
                    <ErrorMessage
                      name="nomineeSecondMobile"
                      component="p"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>
                </div>
              </div> */}

              {/* Upload Nominee Documents Section */}
              {/* <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Upload className="w-5 h-5 text-amber-600" />
                  Upload Nominee Documents
                </h4>

                {[
                  { key: "nomineePhoto", label: "Nominee Photo" },
                  {
                    key: "nomineeAadhaarFront",
                    label: "Nominee Aadhaar Front",
                  },
                  { key: "nomineeAadhaarBack", label: "Nominee Aadhaar Back" },
                  { key: "nomineePanCard", label: "Nominee PAN Card" },
                  { key: "nomineeVoterId", label: "Nominee Voter ID" },
                  {
                    key: "nomineeCancelledCheque",
                    label: "Nominee Cancelled Cheque",
                  },
                ].map(({ key, label }) => (
                  <div key={key} className="mb-6">
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      {label}
                    </label>

                    {previews[key as keyof typeof previews] && (
                      <div className="mb-3 relative inline-block">
                        <img
                          // src={previews[key as keyof typeof previews]}
                          src={`http://localhost:4000/uploads/${
                            previews[key as keyof typeof previews]
                          }`}
                          alt={`${label} preview`}
                          className="w-48 h-32 object-cover rounded-lg border"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            deleteFile(
                              key as keyof typeof previews,
                              setFieldValue
                            )
                          }
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center"
                        >
                          ✕
                        </button>
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500"
                      onChange={(e) =>
                        handleFileUpload(
                          e,
                          key as keyof typeof previews,
                          setFieldValue
                        )
                      }
                    />
                    <ErrorMessage
                      name={key}
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </div>
                ))}
              </div> */}

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                {/* <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setPreviews({
                      borrowerPhoto: "",
                      aadhaarFront: "",
                      aadhaarBack: "",
                      panCard: "",
                      voterId: "",
                      cancelledCheque: "",
                      nomineePhoto: "",
                      nomineeAadhaarFront: "",
                      nomineeAadhaarBack: "",
                      nomineePanCard: "",
                      nomineeVoterId: "",
                      nomineeCancelledCheque: "",
                    });
                  }}
                  className="px-5 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Reset
                </button> */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg"
                >
                  {isSubmitting ? "Submitting..." : "Update Borrower"}
                </button>
              </div>

              {/* Feedback Messages */}
              {successMessage && (
                <p className="text-green-600 mt-4 text-sm">{successMessage}</p>
              )}
              {errorMessage && (
                <p className="text-red-600 mt-4 text-sm">{errorMessage}</p>
              )}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
