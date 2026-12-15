import { skillGroups } from "@/components/skills.data";
import { StackLogo } from "@/components/projects/stack-logo";

export function Skills() {
  return (
    <div className="grid gap-4">
      {skillGroups.map((skillGroup) => (
        <div key={skillGroup.label} className="grid gap-2">
          <h3 className="text-sm text-muted-foreground">{skillGroup.label}</h3>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {skillGroup.skills.map((skill) => (
              <li key={skill.slug} className="inline-flex items-center gap-1">
                <StackLogo stackIcon={skill} />
                {skill.title}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
