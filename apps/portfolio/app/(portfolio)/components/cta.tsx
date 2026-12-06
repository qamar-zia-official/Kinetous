import { Button } from "@repo/ui/button";
import { Download, Workflow } from "lucide-react";

export default function CTA() {
  return (
    <>
      <Button variant="secondary" size="lg">
        <Download />
        Download Resume
      </Button>
      <Button variant="secondary" size="lg">
        <Workflow />
        View Projects
      </Button>
    </>
  );
}
