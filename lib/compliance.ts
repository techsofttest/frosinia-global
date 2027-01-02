export interface ComplianceSeo {
  id: number;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
}

export interface ComplianceBannerData {
  id: number;
  title: string;
  highlight_title: string;
  description: string;
  image: string | null;
}

export interface ComplianceApiResponse {
  status: boolean;
  data: {
    seo: ComplianceSeo;
    bannerData: ComplianceBannerData;
  };
}

// --------------------------------------------------
// Get Compliance Data
// --------------------------------------------------

export async function getComplianceData(): Promise<ComplianceApiResponse | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/compliance`,
      {
        next: {
          revalidate: 10,
        },
      },
    );

    if (!response.ok) {
      throw new Error(`Compliance API error: ${response.status}`);
    }

    const result: ComplianceApiResponse = await response.json();

    if (!result.status) {
      return null;
    }

    return result;
  } catch (error) {
    console.error("Failed to fetch compliance data:", error);
    return null;
  }
}
