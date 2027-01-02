export interface Principle {
  title: string;
  description: string;
}

export interface ApproachStep {
  heading: string;
  description: string;
  supporting_description: string;
}

export interface OurApproachStep {
  heading: string;
  description: string;
}

// --------------------------------------------------
// About
// --------------------------------------------------

export interface AboutData {
  id: number;
  heading: string;
  highlight_title: string;
  description: string;
  image: string;
  sub_heading: string;
  sub_description: string;
  license_title: string;
  license_description: string;
}

// --------------------------------------------------
// Philosophy
// --------------------------------------------------

export interface PhilosophyData {
  id: number;
  heading: string;
  highlight_title: string;
  description: string;
  principles: Principle[];
}

// --------------------------------------------------
// Services
// --------------------------------------------------

export interface ServicesData {
  id: number;
  heading: string;
  highlight_title: string;
  description: string;
}

// --------------------------------------------------
// Specialist
// --------------------------------------------------

export interface SpecialistData {
  id: number;
  heading: string;
  sub_heading: string;
  description: string;
  points: string[];
}

// --------------------------------------------------
// Approach (ID 5)
// --------------------------------------------------

export interface ApproachData {
  id: number;
  heading: string;
  highlight_title: string;
  description: string;
  image: string;
  steps: ApproachStep[];
  offshore_description: string;
}

// --------------------------------------------------
// Our Approach (ID 11)
// --------------------------------------------------

export interface OurApproachData {
  id: number;
  steps: OurApproachStep[];
  offshore_description: string;
}

// --------------------------------------------------
// Frosinia Advantage
// --------------------------------------------------

export interface FrosiniaAdvantageData {
  id: number;
  heading: string;
  highlight_title: string;
  description: string;
  image: string;
  points: Principle[];
}

// --------------------------------------------------
// Commitment
// --------------------------------------------------

export interface CommitmentData {
  id: number;
  heading: string;
  description: string;
  closing_statement: string;
}

// --------------------------------------------------
// Conduct
// --------------------------------------------------

export interface ConductData {
  id: number;
  heading: string;
  highlight_title: string;
  sub_heading: string;
  description: string;
}

// --------------------------------------------------
// Company
// --------------------------------------------------

export interface CompanyData {
  id: number;
  heading: string;
}

// --------------------------------------------------
// Who We Are
// --------------------------------------------------

export interface WhoWeAreData {
  id: number;
  heading: string;
  highlight_title: string;
  description: string;
  second_description: string;
  image: string;
  license_title: string;
  license_description: string;
  location_title: string;
  location_description: string;
}

// --------------------------------------------------
// Why Work With Us
// --------------------------------------------------

export interface WhyWorkWithUsData {
  id: number;
  points: string[];
}

// --------------------------------------------------
// Compliance
// --------------------------------------------------

export interface ComplianceData {
  id: number;
  image: string;
  first_heading: string;
  first_description: string;
  second_heading: string;
  second_description: string;
}

// --------------------------------------------------
// All Pages Data
// --------------------------------------------------

export interface PagesData {
  about: AboutData;
  philosophy: PhilosophyData;
  services: ServicesData;
  specialist: SpecialistData;
  approach: ApproachData;
  our_approach: OurApproachData;
  frosinia_advantage: FrosiniaAdvantageData;
  commitment: CommitmentData;
  conduct: ConductData;
  company: CompanyData;
  who_we_are: WhoWeAreData;
  why_work_with_us: WhyWorkWithUsData;
  compliance: ComplianceData;
}

// --------------------------------------------------
// API Response
// --------------------------------------------------

interface ApiResponse<T> {
  status: boolean;
  data: T;
}

// --------------------------------------------------
// Get Pages API
// --------------------------------------------------

export async function getPages(): Promise<PagesData | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pages`, {
      next: { revalidate: 10 },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch pages data");
    }

    const result: ApiResponse<PagesData> = await response.json();

    if (!result.status) {
      return null;
    }

    return result.data;
  } catch (error) {
    console.error("Pages API Error:", error);
    return null;
  }
}
