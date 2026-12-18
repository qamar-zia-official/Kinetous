import Link from "next/link";
import { Button } from "@repo/ui/button";
import { Download, Workflow } from "lucide-react";

export default function CTA() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" size="lg" render={<Link href="/resume" />}>
        <Download />
        View Resume
      </Button>
      <Button variant="secondary" size="lg" render={<Link href="/projects" />}>
        <Workflow />
        View Projects
      </Button>
    </div>
  );
}
