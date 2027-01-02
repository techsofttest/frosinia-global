export interface HomeSeo {
  id: number;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
}

export interface HomeBanner {
  id: number;
  title: string;
  highlight_title: string;
  description: string;
  image: string | null;
}

export interface HomeApiResponse {
  status: boolean;
  data: {
    seo: HomeSeo;
    bannerData: HomeBanner;
  };
}

// --------------------------------------------------
// Get Home Data
// --------------------------------------------------

export async function getHomeData(): Promise<HomeApiResponse | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/home`, {
      next: {
        revalidate: 10,
      },
    });

    if (!response.ok) {
      throw new Error(`Home API error: ${response.status}`);
    }

    const result: HomeApiResponse = await response.json();

    if (!result.status) {
      return null;
    }

    return result;
  } catch (error) {
    console.error("Failed to fetch home data:", error);
    return null;
  }
}
