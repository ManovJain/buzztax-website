import SidebarLayout from "../components/SidebarLayout";
import Header from "../components/Header";
import Hero from "../components/Hero";
import FeaturesGrid from "../components/FeaturesGrid";
import Screenshot from "../components/Screenshot";
import CommandCenter from "../components/CommandCenter";
import Agents from "../components/Agents";
import Integrations from "../components/Integrations";
import Stats from "../components/Stats";
import Articles from "../components/Articles";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <SidebarLayout>
      <Header />
      <main>
        <Hero />
        <FeaturesGrid />
        <Screenshot />
        <CommandCenter />
        <Agents />
        <Integrations />
        <Stats />
        <Articles />
      </main>
      <Footer />
    </SidebarLayout>
  );
}
