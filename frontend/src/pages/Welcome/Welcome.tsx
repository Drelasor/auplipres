
import Navbar from "@/components/layout/Navbar";
import HeroCarousel from "@/components/ui/carousel";

import welcome1 from "@/assets/images/Welcome1.jpg";
import welcome2 from "@/assets/images/Welcome2.png";
import welcome3 from "@/assets/images/Welcome3.png";

const slides = [
  {
    image: welcome1,
    title: "L'art de faire fleurir le papier",
    subtitle: "L'élégance de l'origami, la poésie des fleurs.",
    buttonLabel: "Découvrir notre univers",
    buttonLink: "/home",
  },
  {
    image: welcome2,
    title: "Des créations uniques",
    subtitle: "Chaque fleur raconte une histoire.",
    buttonLabel: "Explorer nos créations",
    buttonLink: "/home",
  },
  {
    image: welcome3,
    title: "La beauté du fait main",
    subtitle: "Un savoir-faire artisanal, une touche de poésie.",
    buttonLabel: "Entrer dans notre univers",
    buttonLink: "/home",
  },
];

function Welcome() {
  return (
    <main>
      <div className="absolute inset-x-0 top-0 z-30">
        <Navbar />
      </div>

      <HeroCarousel slides={slides} interval={5000} />
    </main>
  );
}

export default Welcome;
