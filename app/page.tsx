import Image from "next/image";
import Navbar from "@/components/ui/navbar";
import Hero from "@/components/ui/hero";
import Services from "@/components/ui/services";
import FashionWeek from "@/components/ui/fashion-week";
import Footer from "@/components/ui/footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <FashionWeek />
      <Footer />
    </div>
  );
}
