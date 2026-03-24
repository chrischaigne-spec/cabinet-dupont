import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { siteConfig } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
};

export default function Confidentialite() {
  return (
    <>
      <Navbar />
      <main className="pt-40 pb-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h1 className="font-heading text-4xl sm:text-5xl font-light tracking-tight text-navy mb-10">
            Politique de confidentialité
          </h1>
          <div className="prose prose-slate max-w-none text-[15px] leading-[1.8] text-slate-custom space-y-8">
            <section>
              <h2 className="font-heading text-2xl font-medium text-navy">Collecte des données</h2>
              <p>
                Dans le cadre de la prise de rendez-vous en ligne, nous collectons les données suivantes :
                nom, adresse email, numéro de téléphone. Ces données sont nécessaires au traitement
                de votre demande et ne sont utilisées à aucune autre fin.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-2xl font-medium text-navy">Responsable du traitement</h2>
              <p>
                {siteConfig.name}<br />
                {siteConfig.address.street}, {siteConfig.address.zip} {siteConfig.address.city}<br />
                Email : {siteConfig.email}
              </p>
            </section>
            <section>
              <h2 className="font-heading text-2xl font-medium text-navy">Durée de conservation</h2>
              <p>
                Vos données personnelles sont conservées pour une durée maximale de 3 ans à compter
                de votre dernier contact avec notre cabinet, conformément aux recommandations de la CNIL.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-2xl font-medium text-navy">Vos droits</h2>
              <p>
                Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification, de suppression
                et de portabilité de vos données. Vous pouvez exercer ces droits en nous contactant
                à l&apos;adresse : {siteConfig.email}.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-2xl font-medium text-navy">Cookies</h2>
              <p>
                Ce site n&apos;utilise pas de cookies de tracking publicitaire. Seuls des cookies techniques
                essentiels au fonctionnement du site peuvent être déposés.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
