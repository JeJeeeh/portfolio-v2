import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { WorkExperienceResponse } from "@/models/workExperience";
import Link from "next/link";

export default function WorkExperienceCard(work: WorkExperienceResponse) {
  return (
    <div className="p-2 flex justify-between rounded-md border-2 border-gray">
      <div className="flex flex-col gap-2">
        <div className="text-xl font-500">{work.project.title}</div>
        <div className="text-gray-500">
          {work.position} @ {work.company.name}
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <Link href={`/admin/data/work/${work.id}`}>
          <Button>Edit</Button>
        </Link>
        <div className="flex items-center gap-2">
          <Switch checked={work.enabled} id={`enabled-${work.id}`} />
          <Label htmlFor={`enabled-${work.id}`}>Enabled</Label>
        </div>
      </div>
    </div>
  );
}
