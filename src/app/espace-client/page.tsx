import Navbar from "@/components/Navbar";
import EspaceClientContent from "@/components/sections/EspaceClientContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Espace Client",
  description: "Accédez à vos documents, factures et échanges avec votre cabinet comptable.",
};

export default function EspaceClient() {
  return (
    <>
      <Navbar />
      <EspaceClientContent />
    </>
  );
}
