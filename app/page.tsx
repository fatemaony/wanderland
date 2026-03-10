import Image from "next/image";
import Hero from "@/components/ui/hero";
import Advartise from "@/components/ui/advartise";
import Services from "@/components/ui/services";
import FashionWeek from "@/components/ui/fashion-week";

export default function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <FashionWeek />
      <Advartise />
    </div>
  );
}
