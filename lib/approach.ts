export interface ApproachSeo {
  id: number;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
}

export interface ApproachBannerData {
  id: number;
  title: string;
  highlight_title: string;
  description: string;
  image: string | null;
}

export interface ApproachApiResponse {
  status: boolean;
  data: {
    seo: ApproachSeo;
    bannerData: ApproachBannerData;
  };
}

// --------------------------------------------------
// Get Approach Data
// --------------------------------------------------

export async function getApproachData(): Promise<ApproachApiResponse | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/approach`,
      {
        next: {
          revalidate: 10,
        },
      },
    );

    if (!response.ok) {
      throw new Error(`Approach API error: ${response.status}`);
    }

    const result: ApproachApiResponse = await response.json();

    if (!result.status) {
      return null;
    }

    return result;
  } catch (error) {
    console.error("Failed to fetch approach data:", error);
    return null;
  }
}
