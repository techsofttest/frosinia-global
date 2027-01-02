export interface ContactSeo {
  id: number;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
}

export interface ContactBanner {
  id: number;
  title: string;
  highlight_title: string;
  description: string;
  image: string | null;
}

export interface ContactDetails {
  id: number;
  business_address: string;
  licensing: string;
  phone: string;
  email: string;
}

export interface ContactApiResponse {
  status: boolean;
  data: {
    seo: ContactSeo;
    bannerData: ContactBanner;
    contact: ContactDetails;
  };
}

// --------------------------------------------------
// Get Contact Data
// --------------------------------------------------

export async function getContactData(): Promise<ContactApiResponse | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
      next: {
        revalidate: 10,
      },
    });

    if (!response.ok) {
      throw new Error(`Contact API error: ${response.status}`);
    }

    const result: ContactApiResponse = await response.json();

    if (!result.status) {
      return null;
    }

    return result;
  } catch (error) {
    console.error("Failed to fetch contact data:", error);
    return null;
  }
}
