import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

interface AboutSection {
  label: string;
  content: string;
}

interface AboutTileProps {
  sections?: AboutSection[];
}

const defaultSections: AboutSection[] = [
  {
    label: "What I'm doing right now",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Building products that solve real problems.",
  },
  {
    label: "Where I'm from",
    content: "Lorem ipsum dolor sit amet. Originally from a place with great weather and even better food.",
  },
  {
    label: "What I used to do",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing. Previously worked on enterprise software and data platforms.",
  },
  {
    label: "What I do now",
    content: "Lorem ipsum dolor sit amet. Currently focused on design systems and building delightful user experiences.",
  },
  {
    label: "Where I'm at now",
    content: "Lorem ipsum dolor sit amet, consectetur. Based in a vibrant city with a thriving tech scene.",
  },
  {
    label: "What I enjoy working on",
    content: "Lorem ipsum dolor sit amet. Products that combine beautiful design with powerful functionality.",
  },
];

export default function AboutTile({ sections = defaultSections }: AboutTileProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card className="overflow-visible" data-testid="about-tile">
        <CardContent className="p-8">
          <div className="space-y-6">
            {sections.map((section, index) => (
              <div key={index} className="group" data-testid={`about-section-${index}`}>
                <h3 className="text-xs uppercase tracking-widest font-medium text-muted-foreground mb-2">
                  {section.label}
                </h3>
                <p className="text-foreground leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
