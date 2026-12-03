import HeroSvg from "@/components/svg/HeroSvg";
import Petals from "@/components/svg/Petals";
import ThreadDivider from "@/components/svg/ThreadDivider";
import Services from "@/components/sections/Services";
import SuitGrid from "@/features/suits/components/SuitGrid";
export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden px-4 py-14 text-center">
        <Petals />
        <h1 className="relative text-4xl font-bold text-rose-900 md:text-5xl">Handpicked Indian Suits</h1>
        <p className="relative mt-2 text-gray-600">Elegant designs, festive discounts, tailored to you.</p>
        <div className="relative"><HeroSvg /></div>
      </section>
      <ThreadDivider />
      <SuitGrid />
      <Services />
    </main>
  );
}
