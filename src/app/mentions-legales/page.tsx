import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { siteConfig } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
};

export default function MentionsLegales() {
  return (
    <>
      <Navbar />
      <main className="pt-40 pb-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h1 className="font-heading text-4xl sm:text-5xl font-light tracking-tight text-navy mb-10">
            Mentions légales
          </h1>
          <div className="prose prose-slate max-w-none text-[15px] leading-[1.8] text-slate-custom space-y-8">
            <section>
              <h2 className="font-heading text-2xl font-medium text-navy">Éditeur du site</h2>
              <p>
                {siteConfig.name}<br />
                {siteConfig.address.street}<br />
                {siteConfig.address.zip} {siteConfig.address.city}<br />
                Tél : {siteConfig.phone}<br />
                Email : {siteConfig.email}
              </p>
              <p>
                Forme juridique : SARL<br />
                Capital social : 50 000 €<br />
                Inscrit au tableau de l&apos;Ordre des Experts-Comptables de la région Auvergne-Rhône-Alpes.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-2xl font-medium text-navy">Hébergement</h2>
              <p>
                Ce site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-2xl font-medium text-navy">Propriété intellectuelle</h2>
              <p>
                L&apos;ensemble du contenu de ce site (textes, images, logos, mise en page) est la propriété exclusive
                de {siteConfig.name} ou de ses partenaires. Toute reproduction, même partielle, est interdite
                sans autorisation préalable.
              </p>
            </section>
            <section>
              <h2 className="font-heading text-2xl font-medium text-navy">Responsabilité</h2>
              <p>
                Les informations figurant sur ce site sont données à titre indicatif et sont susceptibles d&apos;évoluer.
                Elles ne constituent en aucun cas un conseil juridique, fiscal ou comptable. Pour tout conseil
                personnalisé, veuillez nous contacter directement.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
