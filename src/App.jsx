import { useEffect, useState } from "react";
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

export default function App() {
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
  );
}