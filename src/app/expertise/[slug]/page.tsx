import { notFound } from "next/navigation";
import { services, siteConfig } from "@/data/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import ExpertisePageContent from "@/components/sections/ExpertisePageContent";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: `${service.title} — ${siteConfig.shortName}`,
    description: `${service.benefit} ${service.heroDescription}`.slice(0, 160),
    openGraph: {
      title: `${service.title} — ${siteConfig.name}`,
      description: service.benefit,
      type: "website",
      locale: "fr_FR",
    },
  };
}

export default async function ExpertisePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <Navbar />
      <ExpertisePageContent service={service} />
      <Footer />
      <FloatingCTA />
    </>
  );
}
