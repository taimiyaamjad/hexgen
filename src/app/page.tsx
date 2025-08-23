import Header from '@/components/layout/header';
import Hero from '@/components/sections/hero';
import ServicesCarousel from '@/components/sections/services-carousel';
import Features from '@/components/sections/features';
import CreateServer from '@/components/sections/create-server';
import GlobalNetwork from '@/components/sections/global-network';
import GamePanel from '@/components/sections/game-panel';
import Footer from '@/components/layout/footer';
import GateAnimation from '@/components/layout/gate-animation';
import DiscordPromo from '@/components/sections/discord-promo';

export default function Home() {
  return (
    <GateAnimation>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <ServicesCarousel />
          <Features />
          <CreateServer />
          <GlobalNetwork />
          <DiscordPromo />
          <GamePanel />
        </main>
        <Footer />
      </div>
    </GateAnimation>
  );
}
