export interface ServiceSeo {
  id: number;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
}

export interface ServiceBanner {
  id: number;
  title: string;
  highlight_title: string;
  description: string;
  image: string | null;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  image: string | null;
}

export interface ServiceApiResponse {
  status: boolean;
  data: {
    seo: ServiceSeo;
    bannerData: ServiceBanner;
    services: ServiceItem[];
  };
}

// --------------------------------------------------
// Get Service Data
// --------------------------------------------------

export async function getServiceData(): Promise<ServiceApiResponse | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/services`,
      {
        next: {
          revalidate: 10,
        },
      },
    );

    if (!response.ok) {
      throw new Error(`Service API error: ${response.status}`);
    }

    const result: ServiceApiResponse = await response.json();

    if (!result.status) {
      return null;
    }

    return result;
  } catch (error) {
    console.error("Failed to fetch service data:", error);
    return null;
  }
}
