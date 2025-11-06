import * as Yup from "yup";

export const validationSchemaForForm = Yup.object({
  title: Yup.string().required("Title is required"),
  firstName: Yup.string()
    .required("First name is required")
    .matches(/^[A-Za-z]+$/, "Only alphabets are allowed"),
  middleName: Yup.string().nullable(),
  lastName: Yup.string()
    .required("Last name is required")
    .matches(/^[A-Za-z]+$/, "Only alphabets are allowed"),
  branch: Yup.string().required("Branch name is required"),
  gender: Yup.string().required("Gender is required"),
  dob: Yup.date()
    .required("Date of birth is required")
    .max(new Date(), "Date of birth cannot be in the future"),
  occupation: Yup.string()
    .required("Occupation is required")
    .matches(/^[A-Za-z\s]+$/, "Only alphabets are allowed"),
  aadharNumber: Yup.string()
    .required("Aadhar number is required")
    .matches(/^\d{12}$/, "Must be a valid 12-digit Aadhar number"),
  education: Yup.string().required("Education is required"),
  mobile: Yup.string()
    .required("Mobile number is required")
    .matches(/^[0-9]{10}$/, "Must be a valid 10-digit number"),
  alternateMobile: Yup.string()
    .nullable()
    .matches(/^[0-9]{10}$/, "Must be a valid 10-digit number")
    .notRequired(),
  houseNo: Yup.string().required("House number is required"),
  colony: Yup.string().required("Colony name is required"),
  village: Yup.string().required("Village name is required"),
  tehsil: Yup.string().required("Tehsil is required"),
  district: Yup.string().required("District is required"),
  country: Yup.string().required("Country is required"),
  state: Yup.string().required("State is required"),
  city: Yup.string().required("City is required"),
  fullAddress: Yup.string().required("Full address is required"),
  landmark: Yup.string().nullable(),
  distance: Yup.number()
    .typeError("Distance must be a number")
    .required("Distance is required")
    .min(0, "Distance cannot be negative"),
  borrowerPhoto: Yup.mixed().required("Borrower photo is required"),
  aadhaarFront: Yup.mixed().required("Aadhaar front is required"),
  aadhaarBack: Yup.mixed().required("Aadhaar back is required"),
  panCard: Yup.mixed().required("PAN card is required"),
  voterId: Yup.mixed().required("Voter ID is required"),
  cancelledCheque: Yup.mixed().required("Cancelled cheque is required"),
  familyMembers: Yup.number().required("Family member count is required"),
  workingStatus: Yup.string().required("Select working status"),
  caste: Yup.string().required("Caste is required"),
  religion: Yup.string().required("Religion is required"),
  houseType: Yup.string().required("Select house type"),

  nomineeFullName: Yup.string()
    .required("Nominee full name is required")
    .min(3, "Must be at least 3 characters"),
  relationWithBorrower: Yup.string().required("Relation is required"),
  nomineeAge: Yup.number()
    .required("Age is required")
    .min(1, "Invalid age")
    .max(120, "Invalid age"),
  nomineeOccupation: Yup.string().required("Occupation is required"),
  nomineeOccupationAddress: Yup.string().required(
    "Occupation address is required"
  ),
  nomineeHomeAddress: Yup.string().required("Home address is required"),
  nomineeLandmark: Yup.string().required("Landmark is required"),
  nomineePrimaryMobile: Yup.string()
    .required("Primary mobile number is required")
    .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number"),
  nomineeSecondMobile: Yup.string()
    .nullable()
    .matches(/^[6-9]\d{9}$/, "Enter valid 10-digit mobile number")
    .notRequired(),
  nomineePhoto: Yup.mixed().required("Borrower photo is required"),
  nomineeAadhaarFront: Yup.mixed().required("Aadhaar front is required"),
  nomineeAadhaarBack: Yup.mixed().required("Aadhaar back is required"),
  nomineePanCard: Yup.mixed().required("PAN card is required"),
  nomineeVoterId: Yup.mixed().required("Voter ID is required"),
  nomineeCancelledCheque: Yup.mixed().required("Cancelled cheque is required"),
  creditScore: Yup.number()
    .typeError("Credit score must be a number")
    .required("Credit score is required"),
  loanOfficer: Yup.string().required("Loan officer name is required"),
  occupationAddress: Yup.string().required("Occupation address is required"),
  borrowerDescription: Yup.string().required(
    "Borrower description is required"
  ),
});

export const initialValuesForForm = {
  title: "",
  firstName: "",
  middleName: "",
  lastName: "",
  branch: "",
  gender: "",
  dob: "",
  occupation: "",
  aadharNumber: "",
  education: "",
  mobile: "",
  alternateMobile: "",
  houseNo: "",
  colony: "",
  village: "",
  tehsil: "",
  district: "",
  country: "",
  state: "",
  city: "",
  fullAddress: "",
  landmark: "",
  distance: "",

  familyMembers: "",
  workingStatus: "",
  caste: "",
  religion: "",
  houseType: "",

  creditScore: "",
  loanOfficer: "",
  occupationAddress: "",
  borrowerDescription: "",

  borrowerPhoto: null,
  aadhaarFront: null,
  aadhaarBack: null,
  panCard: null,
  voterId: null,
  cancelledCheque: null,

  nomineeFullName: "",
  relationWithBorrower: "",
  nomineeAge: "",
  nomineeOccupation: "",
  nomineeOccupationAddress: "",
  nomineeHomeAddress: "",
  nomineeLandmark: "",
  nomineePrimaryMobile: "",
  nomineeSecondMobile: "",

  nomineePhoto: null,
  nomineeAadhaarFront: null,
  nomineeAadhaarBack: null,
  nomineePanCard: null,
  nomineeVoterId: null,
  nomineeCancelledCheque: null,
};
