import { createClient } from '@sanity/client'

const client = createClient({
  projectId: '3w9qr9e0',
  dataset: 'production',
  useCdn: false,
  apiVersion: '2026-04-25',
  token: process.env.SANITY_API_TOKEN
})

const updates = [
  // FAQs
  { id: '61b059dc-5783-4040-923e-01878b49303e', set: { questionDe: 'Wie lange dauert die Erstellung einer Website?', answerDe: 'Dank flexibler Prozesse setze ich Standardprojekte innerhalb von 2–4 Wochen um. Die genaue Dauer hängt vom Umfang Ihrer Anforderungen ab.' } },
  { id: 'a9d84cc1-badb-45de-b190-a670df5b9677', set: { questionDe: 'Sind die Kosten von Anfang an transparent?', answerDe: 'Ja, volle Transparenz ist mir wichtig. Nach unserem Gespräch erhalten Sie ein detailliertes Angebot mit einem Festpreis. Keine versteckten Kosten.' } },
  { id: 'd9c9671a-b000-4b3d-a22e-c775699cfde4', set: { questionDe: 'Benötige ich technische Kenntnisse, um die Website zu verwalten?', answerDe: 'Überhaupt nicht. Ich entwickle die Website so, dass Sie Texte und Bilder ganz einfach selbst ändern können – intuitiv und ohne Programmierkenntnisse. Eine Einweisung ist inklusive.' } },
  { id: 'e5f57ad7-5aee-4b86-9a7d-6f96dd909d2e', set: { questionDe: 'Wie unterscheidet sich artipixel von einer klassischen Werbeagentur?', answerDe: 'Während Agenturen lange Abstimmungswege haben, arbeite ich direkt, digital und ergebnisorientiert. Sie kommunizieren persönlich mit mir.' } },
  { id: 'f54063f6-b953-45f7-97c5-ba6410f0fea4', set: { questionDe: 'Wird meine neue Website bei Google sichtbar sein?', answerDe: 'Jede von mir erstellte Website durchläuft eine SEO-Basisoptimierung. Ich achte auf schnelle Ladezeiten und eine saubere Struktur, damit Ihre Website ein hervorragendes Fundament hat.' } },
  
  // Process Steps
  { id: '54e1f1e5-6f49-4c40-a764-e452b421963d', set: { titleDe: 'Wir starten das Projekt.', descriptionDe: 'Technischer Teil, Testen und Launch. Ihre Website ist bereit, die ersten Besucher zu empfangen und Anfragen zu generieren.' } },
  { id: 'eadb6894-f51d-4b55-9e31-4340ea25036d', set: { titleDe: 'Ich gestalte.', descriptionDe: 'Vom Konzept bis zum fertigen Design. Erstellung eines visuellen Erscheinungsbildes, das für Ihr Unternehmen arbeitet. Ohne Vorlagen, mit Liebe zum Detail.' } },
  { id: 'ef82ed0d-71df-4a6b-b2d3-840fc868cf45', set: { titleDe: 'Wir tauschen uns aus.', descriptionDe: 'Sie erklären, ich höre zu. In einem kurzen Gespräch erfahre ich: Was möchten Sie erreichen? Wen möchten Sie ansprechen? Was macht Sie besonders? Daraus entsteht eine klare Ausrichtung.' } },

  // Projects
  { id: '2622af71-3c32-43be-a5ec-f45bd94025f5', set: { titleDe: 'Dental Clinic Berlin', categoryDe: 'Gesundheit & Medizin', typeDe: 'Konzept', descriptionDe: 'Moderne Website für eine Zahnklinik in Berlin. Fokus auf Vertrauen, Sauberkeit und Professionalität. Inklusive Online-Terminbuchung und detaillierter Leistungsbeschreibung.' } },
  { id: '386f9b78-a7c5-4258-b84f-b1c5276775d5', set: { titleDe: 'Premium Estate', categoryDe: 'Immobilien', typeDe: 'Komplett-Website', descriptionDe: 'Landingpage für den Verkauf von Luxusimmobilien. Einsatz von 3D-Rundgängen, hochwertigen Fotos und Premium-Typografie.' } },
  { id: '9c94bf68-5d07-4754-9124-b57319456c61', set: { titleDe: 'Residenz Immobilien', categoryDe: 'Immobilien', typeDe: 'Projekt', descriptionDe: 'Elegante Website für eine Luxusimmobilienagentur. Große Fotos und benutzerfreundliche Filter.' } },
  { id: 'b5ec9384-a949-4223-86f5-a078e23c705f', set: { titleDe: 'Der Lackkünstler', categoryDe: 'Handwerk & Bau', typeDe: 'Projekt', descriptionDe: 'Professionelle Website für eine Autolackiererei. Modernes Design, Galerie der Arbeiten und Buchungsformular.' } },
  { id: 'be9bba08-565c-4db7-a0f3-76d54362da9e', set: { titleDe: 'BuildPro GmbH', categoryDe: 'Handwerk & Bau', typeDe: 'Projekt', descriptionDe: 'Unternehmenswebsite für ein Bauunternehmen. Strenges Design, Präsentation abgeschlossener Projekte und CRM-Integration zur Lead-Erfassung.' } },
  { id: 'drafts.be9bba08-565c-4db7-a0f3-76d54362da9e', set: { titleDe: 'BuildPro GmbH', categoryDe: 'Handwerk & Bau', typeDe: 'Projekt', descriptionDe: 'Unternehmenswebsite für ein Bauunternehmen. Strenges Design, Präsentation abgeschlossener Projekte und CRM-Integration zur Lead-Erfassung.' } },
  { id: 'c5f43bfc-8794-4bc4-ac69-cb91d4ab8695', set: { titleDe: 'Beauty Lounge', categoryDe: 'Schönheit & Ästhetik', typeDe: 'Konzept', descriptionDe: 'Elegante Website für einen Premium-Schönheitssalon. Instagram-Integration, Preisliste mit einfacher Navigation und Buchungsformular.' } },

  // Services
  { id: '337aec59-3c37-41af-8737-187c06cb02dc', set: { titleDe: 'Websites für Unternehmen', descriptionDe: 'Entwicklung moderner Websites mit Next.js. Schnelle Ladezeiten, SEO-Optimierung und Responsiveness für alle Geräte.', timeDe: '2–4 Wochen', includesDe: ['Individuelles Design', 'Mobile Optimierung', 'Klare Struktur', 'DSGVO-konform'] } },
  { id: '9402a129-a0cc-475e-9dd6-36522107d170', set: { titleDe: 'Logo & Corporate Design', descriptionDe: 'Schaffung eines einzigartigen visuellen Erscheinungsbildes für Ihre Marke. Einprägsame Logos, Schriften und Farben.', timeDe: '1–2 Wochen', includesDe: ['Einzigartiges Logo', 'Farb- und Schriftkonzept', 'Einheitlicher visueller Stil', 'Dateien für Druck und Web'] } },
  { id: 'aa598636-e49e-4865-bcff-69028fb0b3e2', set: { titleDe: 'Support & Vorlagen', descriptionDe: 'Unterstützung bei der Website-Pflege, Erstellung von Social-Media-Vorlagen und Drucksachen für Ihr Unternehmen.', timeDe: 'Nach Absprache', includesDe: ['Social-Media-Vorlagen', 'Printdesign', 'Visuals für Events', 'Präsentationsdesign'] } },

  // SiteSettings
  { 
    id: 'dc11ee20-e1f2-4344-aed9-e40590eaf633', 
    set: { 
      aboutTitleDe: 'Über mich und artipixel', 
      ctaSubtitleDe: 'Haben Sie eine Idee oder brauchen Sie einen frischen Blick auf Ihre Marke? Lassen Sie uns unverbindlich besprechen, wie wir Ihre Vision umsetzen können.', 
      ctaTitleDe: 'Lassen Sie uns Ihr Projekt starten!',
      aboutBioDe: [
        { _key: 'a1', _type: 'block', children: [{ _key: 'a1-1', _type: 'span', marks: [], text: 'Ich bin Artjom Potapov, Designer und Gründer von artipixel. Ich entwickle strategisches Webdesign und visuelle Markenidentitäten für Unternehmen, die klar, professionell auftreten und einen bleibenden Eindruck hinterlassen möchten.' }], markDefs: [], style: 'normal' },
        { _key: 'b2', _type: 'block', children: [{ _key: 'b2-1', _type: 'span', marks: [], text: 'Mein Fokus liegt auf durchdachtem Design: nicht nur Ästhetik, sondern auch Struktur, Positionierung und Wiedererkennung. Jedes Projekt wird unter Berücksichtigung der Zielgruppe, der Markenidentität und einer nachhaltigen Wirkung erstellt.' }], markDefs: [], style: 'normal' },
        { _key: 'c3', _type: 'block', children: [{ _key: 'c3-1', _type: 'span', marks: [], text: 'Design ist für mich kein Selbstzweck, sondern ein Werkzeug, das Ihre Vision sichtbar und überzeugend macht. Ich helfe kleinen Unternehmen und Einzelunternehmern, einen professionellen Auftritt zu schaffen.' }], markDefs: [], style: 'normal' }
      ]
    } 
  },
  { 
    id: 'drafts.dc11ee20-e1f2-4344-aed9-e40590eaf633', 
    set: { 
      aboutTitleDe: 'Über mich und artipixel', 
      ctaSubtitleDe: 'Haben Sie eine Idee oder brauchen Sie einen frischen Blick auf Ihre Marke? Lassen Sie uns unverbindlich besprechen, wie wir Ihre Vision umsetzen können.', 
      ctaTitleDe: 'Lassen Sie uns Ihr Projekt starten!',
      aboutBioDe: [
        { _key: 'a1', _type: 'block', children: [{ _key: 'a1-1', _type: 'span', marks: [], text: 'Ich bin Artjom Potapov, Designer und Gründer von artipixel. Ich entwickle strategisches Webdesign und visuelle Markenidentitäten für Unternehmen, die klar, professionell auftreten und einen bleibenden Eindruck hinterlassen möchten.' }], markDefs: [], style: 'normal' },
        { _key: 'b2', _type: 'block', children: [{ _key: 'b2-1', _type: 'span', marks: [], text: 'Mein Fokus liegt auf durchdachtem Design: nicht nur Ästhetik, sondern auch Struktur, Positionierung und Wiedererkennung. Jedes Projekt wird unter Berücksichtigung der Zielgruppe, der Markenidentität und einer nachhaltigen Wirkung erstellt.' }], markDefs: [], style: 'normal' },
        { _key: 'c3', _type: 'block', children: [{ _key: 'c3-1', _type: 'span', marks: [], text: 'Design ist für mich kein Selbstzweck, sondern ein Werkzeug, das Ihre Vision sichtbar und überzeugend macht. Ich helfe kleinen Unternehmen und Einzelunternehmern, einen professionellen Auftritt zu schaffen.' }], markDefs: [], style: 'normal' }
      ]
    } 
  },

  // USPs
  { id: '2ab25a6b-1b60-43e8-8095-a776e6bf83b9', set: { titleDe: 'SEO & Geschwindigkeit', descriptionDe: 'Websites, die schnell laden und hohe Positionen in der Suche einnehmen.' } },
  { id: '427e395d-3b6a-4960-a31c-cfb881ba5e03', set: { titleDe: 'Klarer Content', descriptionDe: 'Verständliche Inhalte — Besucher erfassen sofort Ihr Angebot.' } },
  { id: '65fd7f0f-c4b8-41e1-b377-0494f2665bab', set: { titleDe: 'Individuelles Design', descriptionDe: 'Ein maßgeschneidertes Design, das Ihre Marke widerspiegelt.' } },
  { id: 'c5c20ee4-ae8d-4d3d-a6b2-8593ef04da59', set: { titleDe: 'Schnelle Umsetzung', descriptionDe: 'Zügige Umsetzung statt monatelanger Agenturprozesse.' } },
  { id: 'd083f514-87ea-43ab-b638-ee17f5ac8089', set: { titleDe: 'Vertrauen & Kunden', descriptionDe: 'Websites, die Vertrauen wecken und Kunden anziehen.' } },
  { id: 'e66f940c-47ff-484a-8097-fd84e7b147f2', set: { titleDe: 'Persönlicher Support', descriptionDe: 'Persönliche Betreuung vor und nach dem Launch.' } }
]

async function main() {
  console.log('Starting updates...')
  for (const update of updates) {
    try {
      await client.patch(update.id).set(update.set).commit()
      console.log(`Updated document: ${update.id}`)
    } catch (err: any) {
      console.error(`Failed to update ${update.id}:`, err.message)
    }
  }
  console.log('All updates completed!')
}

main()
