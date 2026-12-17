import type { StackIcon } from "@/components/projects/projects.data";
import { StackLogo } from "@/components/projects/stack-logo";
import { skillGroups } from "@/components/skills/skills.data";

const allSkills = skillGroups.flatMap((skillGroup) => skillGroup.skills);
const ROW_COUNT = 3;
const skillsPerRow = Math.ceil(allSkills.length / ROW_COUNT);
const skillRows = Array.from({ length: ROW_COUNT }, (_emptySlot, rowIndex) =>
  allSkills.slice(rowIndex * skillsPerRow, (rowIndex + 1) * skillsPerRow),
);

function SkillItem({ skill, isCopy }: { skill: StackIcon; isCopy: boolean }) {
  return (
    <li
      aria-hidden={isCopy || undefined}
      className={`mr-6 inline-flex items-center gap-1 whitespace-nowrap ${isCopy ? "motion-reduce:hidden" : ""}`}
    >
      <StackLogo stackIcon={skill} />
      {skill.title}
    </li>
  );
}

export function Skills() {
  return (
    <div className="group grid gap-2 overflow-hidden text-sm mask-x-from-90% motion-reduce:mask-none">
      {skillRows.map((skills, rowIndex) => (
        <ul
          key={rowIndex}
          className={`flex w-max group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:gap-y-2 ${rowIndex % 2 === 1 ? "animate-marquee-reverse" : "animate-marquee"}`}
        >
          {skills.map((skill) => (
            <SkillItem key={skill.slug} skill={skill} isCopy={false} />
          ))}
          {skills.map((skill) => (
            <SkillItem key={`${skill.slug}-copy`} skill={skill} isCopy />
          ))}
        </ul>
      ))}
    </div>
  );
}
