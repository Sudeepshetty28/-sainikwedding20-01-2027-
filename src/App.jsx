import { LangProvider } from "./components/LanguageContext.jsx";
import LanguageButton from "./components/LanguageButton.jsx";
import Hero from "./components/Hero.jsx";
import Couple from "./components/Couple.jsx";
import Families from "./components/Families.jsx";
import Venue from "./components/Venue.jsx";
import Countdown from "./components/Countdown.jsx";
import MoreDetails from "./components/MoreDetails.jsx";
import ScratchCard from "./components/ScratchCard.jsx";
import Closing from "./components/Closing.jsx";
import MusicButton from "./components/MusicButton.jsx";
import { Analytics } from "@vercel/analytics/react";

export default function App() {
  return (
    <LangProvider>
      <main>
        <Hero />
        <Couple />
        <Families />
        <Venue />
        <Countdown />
        <MoreDetails />
        <ScratchCard />
        <Closing />
        <MusicButton />
      </main>
      <LanguageButton />
      <Analytics />
    </LangProvider>
  );
}
