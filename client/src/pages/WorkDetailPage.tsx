import { useParams } from "wouter";
import WorkDetail from "@/components/WorkDetail";
import { getWorkItem } from "@/data/portfolio";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function WorkDetailPage() {
  const params = useParams<{ id: string }>();
  const workItem = getWorkItem(params.id || "");

  if (!workItem) {
    return (
      <div className="min-h-screen pt-24 pb-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-semibold mb-4">Work item not found</h1>
          <Link href="/work">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Work
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <WorkDetail
        id={workItem.id}
        name={workItem.name}
        role={workItem.role}
        tools={workItem.tools}
        timeline={workItem.timeline}
        description={workItem.description}
        context={workItem.context}
        isProject={workItem.isProject}
      />
    </div>
  );
}
