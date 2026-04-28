import SectionHeading from "@/components/ui/SectionHeading";

export default function ImpressumPage() {
  return (
    <main className="pt-48 pb-24 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <SectionHeading 
          title="Impressum" 
          subtitle="Angaben gemäß § 5 DDG"
        />
        
        <div className="mt-12 space-y-8 text-muted leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-primary mb-4 font-logo">Angaben gemäß § 5 DDG</h2>
            <p>
              Artjom Potapow<br />
              Sandstr. 40a<br />
              13593 Berlin
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4 font-logo">Kontakt</h2>
            <p>
              Telefon: +49 1520 6500900<br />
              E-Mail: info@artipixel.de
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4 font-logo">Wirtschafts-Identifikationsnummer</h2>
            <p>
              Wirtschafts-Identifikationsnummer gemäß § 139c Abgabenordnung:<br />
              DE459011032
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4 font-logo">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
