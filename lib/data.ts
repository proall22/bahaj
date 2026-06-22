export const SITE = {
  name: "BAHJA",
  fullName: "BAHJA Manpower Company",
  tagline: "Your journey to the Gulf, carried with trust.",
  phone: "+251 913 92 59 69",
  hotlines: ["+251 913 92 59 69"],
  email: "info@bahjamanpower.com",
  address: "Bole Road, Friendship Building, 5th Floor, Office 501",
  city: "Addis Ababa, Ethiopia",
  telegram: "https://t.me/bahjamanpower",
  whatsapp: "https://wa.me/251913925969",
  license: "License No. ETH/12345/2015",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Categories" },
  { href: "/requirements", label: "Requirements" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const STATS = [
  { value: "1,000+", label: "Workers Deployed" },
  { value: "100%", label: "Legal & Licensed" },
  { value: "5+", label: "Gulf Destinations" },
];

export const DESTINATIONS = [
  { name: "Saudi Arabia", x: 700, y: 70 },
  { name: "UAE", x: 730, y: 175 },
  { name: "Qatar", x: 720, y: 280 },
  { name: "Kuwait", x: 690, y: 380 },
  { name: "Bahrain", x: 640, y: 460 },
];

export type JobSector = {
  icon: "home" | "car" | "chef" | "nurse" | "care" | "garden";
  title: string;
  description: string;
};

export const JOB_SECTORS: JobSector[] = [
  {
    icon: "home",
    title: "Domestic Worker",
    description:
      "Trustworthy housekeepers trained in modern home care, household management, and professional ethics.",
  },
  {
    icon: "car",
    title: "Private Driver",
    description:
      "Licensed drivers fully familiar with Gulf traffic regulations and safe, courteous service.",
  },
  {
    icon: "chef",
    title: "Professional Cook",
    description:
      "Culinary specialists skilled in preparing Arab, Ethiopian, and international dishes for private households.",
  },
  {
    icon: "nurse",
    title: "Home Private Nurse",
    description:
      "Certified health workers offering attentive medical support and wellness care for families.",
  },
  {
    icon: "care",
    title: "Dedicated Caregiver",
    description:
      "Patient, nurturing caregivers for children and elderly family members, trained in first response.",
  },
  {
    icon: "garden",
    title: "Professional Gardener",
    description:
      "Hardworking specialists in compound upkeep, landscaping, and seasonal garden maintenance.",
  },
];

export type Requirement = {
  icon: "passport" | "visa" | "coc" | "medical" | "biometric" | "id";
  title: string;
  description: string;
};

export const REQUIREMENTS: Requirement[] = [
  {
    icon: "passport",
    title: "Passport",
    description: "A valid travel document with a minimum of 6 months remaining validity.",
  },
  {
    icon: "visa",
    title: "Work Visa",
    description: "Legal employment visa issued and verified by the destination country.",
  },
  {
    icon: "coc",
    title: "COC Certification",
    description: "Certificate of Competency proving trade skill and pre-departure training.",
  },
  {
    icon: "medical",
    title: "Medical Checkup",
    description: "Comprehensive health clearance issued by an authorized medical center.",
  },
  {
    icon: "biometric",
    title: "Biometrics (Ashara)",
    description: "Official fingerprint and biometric registration clearance.",
  },
  {
    icon: "id",
    title: "Fayda ID",
    description: "Ethiopia's national digital identification certificate and number.",
  },
];

export const PROCESS_STEPS = [
  {
    title: "Register",
    description: "Submit your details and documents through our office or this website.",
  },
  {
    title: "Document Verification",
    description: "Our team checks your passport, Fayda ID, and certifications for completeness.",
  },
  {
    title: "Training & Orientation",
    description: "Pre-departure cultural orientation and role-specific skill preparation.",
  },
  {
    title: "Visa & Travel Processing",
    description: "We handle medical clearance, biometrics, and visa coordination on your behalf.",
  },
  {
    title: "Deployment",
    description: "Fly out with a confirmed contract and ongoing support from our team abroad.",
  },
];

export const VALUES = [
  {
    icon: "shield",
    title: "Trust",
    description: "Every placement is licensed, contracted, and verified before departure.",
  },
  {
    icon: "heart",
    title: "Care",
    description: "We treat every applicant like family, from registration to arrival abroad.",
  },
  {
    icon: "eye",
    title: "Transparency",
    description: "No hidden fees, no false promises every step is explained plainly.",
  },
  {
    icon: "zap",
    title: "Speed",
    description: "Streamlined processing means most applicants deploy within weeks, not months.",
  },
];

export type TeamMember = {
  initials: string;
  name: string;
  role: string;
  bio: string;
};

export const TEAM: TeamMember[] = [
  {
    initials: "BH",
    name: "Mr. Beshir Hassen Awol ",
    role: "Chief Executive Officer (CEO)",
    bio: "Over 10 years of professional management experience in foreign employment placement.",
  },
  {
    initials: "YB",
    name: "Mr. Yonas Bekele",
    role: "Head of Operations",
    bio: "Directly oversees worker validation, file management, and visa processing.",
  },
  {
    initials: "HG",
    name: "Ms. Hanna Girma",
    role: "Lead Counselor & Trainer",
    bio: "Leads psychological readiness sessions and pre-departure cultural orientation.",
  },
  {
    initials: "DA",
    name: "Mr. Dawit Alemu",
    role: "IT Specialist",
    bio: "Manages the agency's digital systems, records, and application infrastructure.",
  },
];

export const JOB_CATEGORY_OPTIONS = JOB_SECTORS.map((s) => s.title);
export const DESTINATION_OPTIONS = [
  "Saudi Arabia",
  "United Arab Emirates",
  "Qatar",
  "Kuwait",
  "Bahrain",
];
