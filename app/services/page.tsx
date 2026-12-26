import { Header } from "../../components/global/Header";
import { Footer } from "../../components/global/Footer";
import { PageHero } from "../../components/global/PageHero";
import { CtaBannerSection } from "../../components/home/CtaBannerSection";
import { ServiceDetailSection } from "../../components/services/ServiceDetailSection";

const services = [
  {
    id: "commercial-brokerage-and-business-introductions",
    title: "Commercial Brokerage and Business Introductions",
    image: "/service-sec/Commercial Brokerage and Business Introductions.png",
    description:
      "We facilitate introductions between businesses seeking to establish commercial relationships. This may include connecting prospective buyers with sellers, suppliers with purchasers, and companies with suitable distributors, agents or other commercial partners. We help establish initial communication and support the exchange of relevant business information so that parties can assess the potential fit of an opportunity.",
  },
  {
    id: "buyer-and-seller-coordination",
    title: "Buyer and Seller Coordination",
    image: "/service-sec/Buyer and Seller Coordination.png",
    description:
      "We assist in bringing together parties with complementary buying and selling requirements. This includes understanding the broad requirements communicated by each party, identifying potential counterparties and coordinating initial discussions. Where appropriate, we help maintain communication between parties as they clarify product or service specifications, indicative quantities, commercial expectations and proposed next steps.",
  },
  {
    id: "supplier-and-distributor-identification",
    title: "Supplier and Distributor Identification",
    image: "/service-sec/Supplier and Distributor Identification.png",
    description:
      "We support businesses looking to identify potential suppliers, distributors, resellers and other channel partners. Based on the commercial criteria provided, we may help identify relevant market participants and facilitate introductions for independent evaluation. Any appointment, supply arrangement or distribution agreement remains subject to the parties' own due diligence and contractual approval.",
  },
  {
    id: "commercial-opportunity-sourcing",
    title: "Commercial Opportunity Sourcing",
    image: "/service-sec/Commercial Opportunity Sourcing.png",
    description:
      "We assist clients in exploring potential commercial opportunities by developing an understanding of their target markets, business objectives and counterparty requirements. Our brokerage activities may include identifying potential opportunities, making relevant introductions and coordinating preliminary discussions to help parties determine whether there is a basis for further engagement.",
  },
  {
    id: "negotiation-and-transaction-coordination-support",
    title: "Negotiation and Transaction Coordination Support",
    image: "/service-sec/Negotiation and Transaction Coordination Support.png",
    description:
      "At the request of the parties, we may help coordinate communications during preliminary commercial discussions, including arranging meetings, relaying non-binding commercial information and helping parties track outstanding points. We do not make decisions on behalf of buyers or sellers, provide legal advice, or guarantee that negotiations will result in a transaction. Final terms are determined and agreed directly by the contracting parties.",
  },
  {
    id: "market-and-counterparty-liaison",
    title: "Market and Counterparty Liaison",
    image: "/service-sec/Market and Counterparty Liaison.png",
    description:
      "We act as a commercial liaison to help maintain clear communication between introduced parties. This may involve coordinating enquiries, facilitating the exchange of business profiles and publicly shareable information, arranging follow-up discussions and helping ensure that enquiries are directed to the appropriate business contact.",
  },
  {
    id: "ongoing-relationship-and-follow-up-support",
    title: "Ongoing Relationship and Follow-up Support",
    image: "/service-sec/Ongoing Relationship and Follow-up Support.png",
    description:
      "Where appropriate, we support continuity in business relationships established through our brokerage introductions. This can include coordinating follow-up communications, helping parties reconnect on open enquiries and assisting with the organisation of further commercial discussions. Ongoing support is intended to facilitate communication and does not replace either party's operational, compliance or contractual responsibilities.",
  },
  {
    id: "offshore-crude-oil-brokerage",
    title: "Offshore Crude Oil Brokerage",
    image: "/service-sec/Offshore Crude Oil Brokerage.png",
    description:
      "As a complement to our core brokerage services, we facilitate commercial introductions and preliminary discussions between buyers, sellers and suppliers of crude oil in offshore transactions. Such activities are subject to all applicable approvals, regulations and sanctions requirements, and any transaction is agreed directly between the contracting parties.",
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-x-clip bg-white">
      <Header />

      <PageHero
        eyebrow="Our Services"
        title="Connecting requirements with"
        accent="opportunities."
        description="A relationship-driven approach to commercial introductions, coordination and opportunity sourcing."
        dividerFill="fill-surface"
        imageSrc="/hero/services.jpg"
        imageAlt="Our Services at Frosinia Global Group"
      />

      {services.map((service, index) => (
        <ServiceDetailSection
          key={service.id}
          id={service.id}
          index={index}
          title={service.title}
          image={service.image}
          description={service.description}
          isLast={index === services.length - 1}
        />
      ))}

      <CtaBannerSection dividerFill="fill-brand" />
      <Footer />
    </main>
  );
}
