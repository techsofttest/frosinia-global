export interface AboutSeo {
  id: number;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
}

export interface AboutBannerData {
  id: number;
  title: string;
  highlight_title: string;
  description: string;
  image: string | null;
}

export interface AboutApiResponse {
  status: boolean;
  data: {
    seo: AboutSeo;
    bannerData: AboutBannerData;
  };
}

// --------------------------------------------------
// Get About Data
// --------------------------------------------------

export async function getAboutData(): Promise<AboutApiResponse | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/about`, {
      next: {
        revalidate: 10,
      },
    });

    if (!response.ok) {
      throw new Error(`About API error: ${response.status}`);
    }

    const result: AboutApiResponse = await response.json();

    if (!result.status) {
      return null;
    }

    return result;
  } catch (error) {
    console.error("Failed to fetch about data:", error);
    return null;
  }
}
