import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/iptv/Header";
import { Hero } from "@/components/iptv/Hero";
import { Features } from "@/components/iptv/Features";
import { Channels } from "@/components/iptv/Channels";
import { Pricing } from "@/components/iptv/Pricing";
import { Devices } from "@/components/iptv/Devices";
import { HowItWorks } from "@/components/iptv/HowItWorks";
import { Testimonials } from "@/components/iptv/Testimonials";
import { FAQ } from "@/components/iptv/FAQ";
import { CTASection } from "@/components/iptv/CTASection";
import { Footer } from "@/components/iptv/Footer";
import { WhatsAppFloat } from "@/components/iptv/WhatsAppFloat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StreamPro IPTV — +15.000 canais ao vivo em Angola" },
      { name: "description", content: "IPTV premium em Angola com mais de 15.000 canais, filmes e séries em 4K. Suporte 24/7 via WhatsApp. Ative em minutos." },
      { property: "og:title", content: "StreamPro IPTV — +15.000 canais ao vivo em Angola" },
      { property: "og:description", content: "IPTV premium em Angola com mais de 15.000 canais, filmes e séries em 4K. Suporte 24/7 via WhatsApp." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: IptvLanding,
});

function IptvLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Features />
        <Channels />
        <Pricing />
        <Devices />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
