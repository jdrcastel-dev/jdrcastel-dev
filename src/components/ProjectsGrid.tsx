import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Content } from "@/i18n";
import type { ProjectMeta } from "@/i18n/shared";
import ArchitectureDiagram, { type DiagramId } from "./ArchitectureDiagram";

type ProjectsContent = Content["projects"];
export type Labels = Pick<ProjectsContent, "title" | "stackLabel" | "whatTitle" | "howTitle" | "links" | "diagrams">;
export type Project = ProjectsContent["items"][number] & ProjectMeta;

const SubTitle = ({ children }: { children: string }) => (
  <h4 className="mb-3 text-xs font-medium tracking-wide text-brand uppercase">{children}</h4>
);

/**
 * One project as a case study: the story on one side, "How it works" on the other.
 * Sides alternate from project to project on wide screens.
 */
function CaseStudy({ p, index, labels }: { p: Project; index: number; labels: Labels }) {
  const diagramId = p.id in labels.diagrams ? (p.id as DiagramId) : undefined;
  const flip = index % 2 === 1;

  return (
    <Card className={cn("lift spotlight relative overflow-hidden p-0", p.featured && "border-brand/40")}>
      {p.featured && <span className="beam" aria-hidden="true" />}
      <div className="grid md:grid-cols-2">
        <div className={cn("flex flex-col gap-5 p-6 sm:p-8", flip && "md:order-2")}>
          <div>
            <p className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-2 text-pretty text-muted-foreground">{p.summary}</p>
          </div>
          <div>
            <SubTitle>{labels.whatTitle}</SubTitle>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
              {p.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <ul className="flex flex-wrap gap-1.5" aria-label={labels.stackLabel}>
            {p.stack.map((s) => (
              <li key={s.name}>
                <Badge variant="outline" className="font-mono font-normal">
                  {s.name}
                </Badge>
              </li>
            ))}
          </ul>
          {p.links.length > 0 && (
            <div className="mt-auto flex flex-wrap gap-2">
              {p.links.map((l, i) => (
                <a
                  key={l.key}
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  className={buttonVariants({ variant: i === 0 ? "default" : "outline", size: "sm" })}
                >
                  {labels.links[l.key]}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
        {diagramId && (
          <div
            className={cn(
              "flex flex-col justify-center gap-3 border-t bg-muted/20 p-6 sm:p-8 md:border-t-0 md:border-l",
              flip && "md:order-1 md:border-r md:border-l-0",
            )}
          >
            <SubTitle>{labels.howTitle}</SubTitle>
            <ArchitectureDiagram id={diagramId} labels={labels.diagrams[diagramId]} />
          </div>
        )}
      </div>
    </Card>
  );
}

export default function ProjectsGrid({ projects, labels }: { projects: Project[]; labels: Labels }) {
  return (
    <ul className="flex flex-col gap-6" aria-label={labels.title}>
      {projects.map((p, i) => (
        <li key={p.id}>
          <CaseStudy p={p} index={i} labels={labels} />
        </li>
      ))}
    </ul>
  );
}
