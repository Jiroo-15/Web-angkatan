import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  DUMMY_ANNOUNCEMENTS,
  GALLERY_ITEMS,
  LOMBA_ITEMS,
  QUICK_LINKS,
} from "./data/dataAngkatan";
import Navbar from "./components/navbar";
import HeroSection from "./components/HeroSection";
import QuickLinksStrip from "./components/QuickLinksStrip";
import LombaShowcase from "./components/LombaShowcase";
import AnnouncementsSection from "./components/announcementSection";
import GallerySection from "./components/GallerySection";
import Footer from "./components/Footer";
import DetailModal from "./components/DetailModal";
import PixelLoadingScreen from "./components/PixelLoadingScreen";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      anchors: true, // mendukung klik #lomba, #info, #galeri, #beranda
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);


  const [announcements, setAnnouncements] = useState(DUMMY_ANNOUNCEMENTS);
  const [selectedItem, setSelectedItem] = useState(null);

  // Nanti aje,  kalau API Laravel sudah siap
  /*
  useEffect(() => {
    fetch("http://localhost:8000/api/pengumuman")
      .then((res) => res.json())
      .then((data) => setAnnouncements(data))
      .catch((err) => console.error("Gagal ambil data:", err));
  }, []);
  */

  return (

    <>
      <PixelLoadingScreen
        onFinish={() => {
          requestAnimationFrame(() => ScrollTrigger.refresh());
        }}
      /> 

      <div className="min-h-screen bg-[#f4f3ef] text-zinc-900">
        <Navbar />
      <main>
        <HeroSection />
        <QuickLinksStrip links={QUICK_LINKS} />
        <LombaShowcase items={LOMBA_ITEMS} onSelectItem={setSelectedItem} />
        <AnnouncementsSection
          announcements={announcements}
          onSelectItem={setSelectedItem}
        />
        <GallerySection items={GALLERY_ITEMS} />
      </main>
        <Footer />
        <DetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      </div>
    </>
  );
}