import ProfileSection from "@/components/ProfileSection";
import AboutTile from "@/components/AboutTile";

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <ProfileSection />
        <AboutTile />
      </div>
    </div>
  );
}
