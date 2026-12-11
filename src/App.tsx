import { useState } from "react";
import { Header } from "./components/Header";
import { Preloader } from "./components/Preloader";
import { Approach, Hero, Press } from "./components/sections1";
import { Practitioner, Reviews, Treatments } from "./components/sections2";
import { Faq, Fees, Footer, GettingStarted } from "./components/sections3";

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Preloader onLift={() => setReady(true)} onDone={() => window.scrollTo(0, 0)} />
      <Header ready={ready} />
      <main>
        <Hero ready={ready} />
        <Press />
        <Approach />
        <Practitioner />
        <Treatments />
        <Reviews />
        <GettingStarted />
        <Fees />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
