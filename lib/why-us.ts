export interface WhyUsSeo {
  id: number;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
}

export interface WhyUsBannerData {
  id: number;
  title: string;
  highlight_title: string;
  description: string;
  image: string | null;
}

export interface WhyUsApiResponse {
  status: boolean;
  data: {
    seo: WhyUsSeo;
    bannerData: WhyUsBannerData;
  };
}

// --------------------------------------------------
// Get Why Us Data
// --------------------------------------------------

export async function getWhyUsData(): Promise<WhyUsApiResponse | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/why-us`, {
      next: {
        revalidate: 10,
      },
    });

    if (!response.ok) {
      throw new Error(`Why Us API error: ${response.status}`);
    }

    const result: WhyUsApiResponse = await response.json();

    if (!result.status) {
      return null;
    }

    return result;
  } catch (error) {
    console.error("Failed to fetch why us data:", error);
    return null;
  }
}
