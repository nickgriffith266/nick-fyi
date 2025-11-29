import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface WorkDetailProps {
  id: string;
  name: string;
  role: string;
  tools: string[];
  timeline: string;
  description: string;
  context: string;
  isProject?: boolean;
}

export default function WorkDetail({
  id,
  name,
  role,
  tools,
  timeline,
  description,
  context,
  isProject = false,
}: WorkDetailProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto"
      data-testid={`detail-${id}`}
    >
      <Link href="/work">
        <Button variant="ghost" className="mb-8 gap-2" data-testid="button-back">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
      </Link>

      <div className="flex items-center gap-6 mb-8">
        <div
          className={`w-20 h-20 rounded-full bg-gradient-to-br from-muted to-accent flex-shrink-0 ${
            isProject ? "ring-2 ring-terracotta ring-offset-2 ring-offset-background" : ""
          }`}
          data-testid={`img-logo-${id}`}
        />
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight" data-testid={`text-detail-name-${id}`}>
            {name}
          </h1>
          {isProject && (
            <Badge className="mt-2 bg-terracotta text-terracotta-foreground">
              Personal Project
            </Badge>
          )}
        </div>
      </div>

      <div className="space-y-8">
        <Card className="overflow-visible">
          <CardContent className="p-6">
            <h2 className="text-xs uppercase tracking-widest font-medium text-muted-foreground mb-2">
              My Role
            </h2>
            <p className="text-foreground" data-testid={`text-role-${id}`}>{role}</p>
          </CardContent>
        </Card>

        <Card className="overflow-visible">
          <CardContent className="p-6">
            <h2 className="text-xs uppercase tracking-widest font-medium text-muted-foreground mb-3">
              Tools & Technologies
            </h2>
            <div className="flex flex-wrap gap-2" data-testid={`list-tools-${id}`}>
              {tools.map((tool, index) => (
                <Badge key={index} variant="secondary">
                  {tool}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-visible">
          <CardContent className="p-6">
            <h2 className="text-xs uppercase tracking-widest font-medium text-muted-foreground mb-2">
              Timeline
            </h2>
            <p className="text-foreground" data-testid={`text-timeline-${id}`}>{timeline}</p>
          </CardContent>
        </Card>

        <Card className="overflow-visible">
          <CardContent className="p-6">
            <h2 className="text-xs uppercase tracking-widest font-medium text-muted-foreground mb-2">
              Description
            </h2>
            <p className="text-foreground leading-relaxed" data-testid={`text-description-${id}`}>
              {description}
            </p>
          </CardContent>
        </Card>

        <Card className="overflow-visible">
          <CardContent className="p-6">
            <h2 className="text-xs uppercase tracking-widest font-medium text-muted-foreground mb-2">
              Context
            </h2>
            <p className="text-foreground leading-relaxed" data-testid={`text-context-${id}`}>
              {context}
            </p>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
