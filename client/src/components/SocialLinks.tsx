import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { SiStrava, SiLinkedin } from "react-icons/si";
import { Mail } from "lucide-react";

interface SocialLink {
  icon: React.ReactNode;
  label: string;
  href: string;
  description: string;
}

const socialLinks: SocialLink[] = [
  {
    icon: <SiStrava className="w-6 h-6 text-[#FC4C02]" />,
    label: "Strava",
    href: "#",
    description: "Follow my runs",
  },
  {
    icon: <SiLinkedin className="w-6 h-6 text-[#0A66C2]" />,
    label: "LinkedIn",
    href: "#",
    description: "Connect with me",
  },
  {
    icon: <Mail className="w-6 h-6" />,
    label: "Email",
    href: "mailto:hello@example.com",
    description: "hello@example.com",
  },
];

export default function SocialLinks() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card className="max-w-md mx-auto overflow-visible" data-testid="social-links-card">
        <CardContent className="p-8">
          <h2 className="text-xl font-semibold mb-6 text-center" data-testid="text-social-heading">
            Watch Me Run
          </h2>
          
          <div className="space-y-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="flex items-center gap-4 p-4 rounded-lg bg-background hover-elevate transition-all"
                data-testid={`link-social-${link.label.toLowerCase()}`}
              >
                <div className="flex-shrink-0">{link.icon}</div>
                <div>
                  <p className="font-medium">{link.label}</p>
                  <p className="text-sm text-muted-foreground">{link.description}</p>
                </div>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
