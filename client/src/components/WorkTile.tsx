import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

interface WorkTileProps {
  id: string;
  name: string;
  tagline: string;
  isProject?: boolean;
  index?: number;
}

export default function WorkTile({
  id,
  name,
  tagline,
  isProject = false,
  index = 0,
}: WorkTileProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link href={`/work/${id}`}>
        <Card
          className={`group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg overflow-visible ${
            isProject ? "border-2 border-terracotta" : ""
          }`}
          data-testid={`tile-${id}`}
        >
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-2" data-testid={`text-tile-name-${id}`}>
              {name}
            </h3>
            <p className="text-sm text-muted-foreground mb-4" data-testid={`text-tile-tagline-${id}`}>
              {tagline}
            </p>
            <div
              className="aspect-video bg-gradient-to-br from-muted to-accent rounded-lg relative overflow-hidden"
              data-testid={`img-tile-screenshot-${id}`}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-foreground/10 backdrop-blur-sm">
                <span className="text-sm font-medium text-foreground bg-card/90 px-4 py-2 rounded-full">
                  View Details
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
