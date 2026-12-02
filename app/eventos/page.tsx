import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import Snow from "@/components/Snow";
import Footer from "@/components/Footer";
import EventGrid from "@/components/EventGrid";
import CharTitle from "@/components/CharTitle";
import { fetchCuratedEvents } from "@/lib/sources/notion";

export const metadata: Metadata = {
  title: "Eventos",
  description: "Agenda de talleres, charlas y encuentros de IA curados por Spärck.",
  alternates: { canonical: "/eventos" },
};

export const revalidate = 3600;

export default async function EventosPage() {
  const events = await fetchCuratedEvents();

  return (
    <>
      <SiteHeader />
      <main className="relative z-10 site-shell page-main">
        <Snow />
        <header className="page-intro">
          <CharTitle as="h1">Eventos de IA y datos</CharTitle>
          <p>Charlas, talleres y encuentros elegidos por su valor para aprender y conocer gente del ecosistema.</p>
        </header>
        <EventGrid events={events} grouped />
      </main>
      <Footer />
    </>
  );
}
