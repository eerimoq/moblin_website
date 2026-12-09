import Donate from "./components/Donate";
import Download from "./components/Download";
import Features from "./components/Features";
import Footer from "./components/Footer";
import GetStarted from "./components/GetStarted";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Streamers from "./components/Streamers";
import Travels from "./components/Travels";
import Videos from "./components/Videos";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <GetStarted />
        <Download />
        <Features />
        <Streamers />
        <Travels />
        <Videos />
        <Donate />
      </main>
      <Footer />
    </>
  );
}
