export interface Employee {
  id: number;
  employeeId: string;
  fullName: string;
  designation: string;
  department: string;
  email: string;
  phone: string;
  profileImage: string;
  personalInformation: {
    dateOfBirth: string;
    gender: string;
    bloodGroup: string;
    maritalStatus: string;
    nationality: string;
    address: string;
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  bankInformation: {
    bankName: string;
    accountNumber: string;
    ifscCode: string;
    branch: string;
  };
  familyInformation: {
    fatherName: string;
    motherName: string;
    spouseName?: string;
  };
  education: {
    degree: string;
    institution: string;
    year: number;
    percentage: string;
  }[];
  experience: {
    company: string;
    designation: string;
    duration: string;
  }[];
}
