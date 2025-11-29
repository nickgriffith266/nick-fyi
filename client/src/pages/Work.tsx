import { motion } from "framer-motion";
import WorkTile from "@/components/WorkTile";
import { workItems } from "@/data/portfolio";

export default function Work() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2" data-testid="text-work-heading">
            Work
          </h1>
          <p className="text-muted-foreground" data-testid="text-work-description">
            A collection of companies I've worked with and personal projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {workItems.map((item, index) => (
            <WorkTile
              key={item.id}
              id={item.id}
              name={item.name}
              tagline={item.tagline}
              isProject={item.isProject}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
