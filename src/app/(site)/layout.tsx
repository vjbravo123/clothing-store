import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-amber-50 text-gray-900">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
