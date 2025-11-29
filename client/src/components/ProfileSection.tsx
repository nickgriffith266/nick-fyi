import { motion } from "framer-motion";

interface ProfileSectionProps {
  name?: string;
  tagline?: string;
}

export default function ProfileSection({
  name = "Your Name",
  tagline = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Building things that matter.",
}: ProfileSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col md:flex-row gap-8 items-start"
      data-testid="profile-section"
    >
      <div
        className="w-48 h-48 md:w-60 md:h-60 rounded-2xl bg-gradient-to-br from-muted to-accent flex-shrink-0"
        data-testid="profile-image-placeholder"
      />
      <div className="flex-1">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4" data-testid="text-profile-name">
          {name}
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-profile-tagline">
          {tagline}
        </p>
      </div>
    </motion.section>
  );
}
