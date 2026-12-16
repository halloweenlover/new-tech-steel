import AboutHero from "@/components/about/AboutHero";
import AboutDetails from "@/components/about/AboutDetails";
import WhyIRI from "@/components/about/WhyIRI";
import Philosophy from "@/components/about/Philosophy";
import ContactMirror from "@/components/about/ContactMirror";
import Team from "@/components/about/Team";
import DirectorMessage from "@/components/about/DirectorMessage";

export const metadata = { title: "About NewTech Steels", description: "Learn about NewTech Steels and our storage tank manufacturing expertise." };

export default function AboutPage() {
  return (
    <main>
      <AboutHero title="About Our Company" subtitle="Engineered Storage Solutions, Delivered with Precision" imagePath="/wp-content/uploads/2025/06/IMG_1573.webp" />
      <AboutDetails />
      <DirectorMessage />
      <WhyIRI />
      <Philosophy />
      <Team />
      <ContactMirror />
    </main>
  );
}
