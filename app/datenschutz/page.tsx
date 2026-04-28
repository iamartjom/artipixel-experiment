import SectionHeading from "@/components/ui/SectionHeading";

export default function DatenschutzPage() {
  return (
    <main className="pt-48 pb-24 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <SectionHeading 
          title="Datenschutzerklärung" 
          subtitle="Informationen über die Verarbeitung Ihrer personenbezogenen Daten"
        />
        
        <div className="mt-12 space-y-8 text-muted leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-primary mb-4 font-logo">1. Datenschutz auf einen Blick</h2>
            <h3 className="text-lg font-semibold text-primary mb-2">Allgemeine Hinweise</h3>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4 font-logo">2. Hosting</h2>
            <p>
              Wir hosten die Inhalte unserer Website bei folgendem Anbieter:
            </p>
            <p className="font-semibold">Vercel</p>
            <p>
              Anbieter ist die Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA. Wenn Sie unsere Website besuchen, erfasst Vercel verschiedene Logfiles inklusive Ihrer IP-Adressen.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4 font-logo">3. Allgemeine Hinweise und Pflichtinformationen</h2>
            <p>
              Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
            </p>
            <p>
              Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-primary mb-4 font-logo">4. Datenerfassung auf dieser Website</h2>
            <h3 className="text-lg font-semibold text-primary mb-2">Cookies</h3>
            <p>
              Unsere Internetseiten verwenden so genannte „Cookies“. Cookies sind kleine Datenpakete und richten auf Ihrem Endgerät keinen Schaden an. Sie werden entweder vorübergehend für die Dauer einer Sitzung (Session-Cookies) oder dauerhaft (permanente Cookies) auf Ihrem Endgerät gespeichert.
            </p>
            <p>
              Diese Website verwendet ausschließlich technisch notwendige Cookies bzw. lokale Speicherung (LocalStorage), um Ihre Entscheidung zum Datenschutzhinweis zu speichern. Es werden keine Tracking-, Marketing- oder Analyse-Cookies eingesetzt.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
