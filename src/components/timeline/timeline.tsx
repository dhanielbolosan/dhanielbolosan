import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type TimelineEntry = {
  id: string;
  title: string;
  detail: string;
  dates: string;
  description?: string;
};

const lineClassName =
  "relative gap-4 before:absolute before:inset-y-2 before:left-1 before:w-px before:-translate-x-1/2 before:bg-border";
const dotClassName =
  "relative pl-6 before:absolute before:top-2 before:left-0 before:size-2 before:rounded-full before:bg-chrome";

function EntryHeading({ entry }: { entry: TimelineEntry }) {
  return (
    <span className="flex flex-1 flex-wrap items-baseline gap-x-2">
      <span className="w-full font-medium sm:w-auto sm:flex-1">
        {entry.title}
      </span>
      <span className="order-last text-sm text-muted-foreground tabular-nums sm:order-none">
        {entry.dates}
      </span>
      <span className="w-full text-sm text-muted-foreground">
        {entry.detail}
      </span>
    </span>
  );
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const firstEntryId = entries[0]?.id;

  return (
    <Accordion
      defaultValue={firstEntryId ? [firstEntryId] : []}
      className={lineClassName}
    >
      {entries.map((entry) => (
        <AccordionItem key={entry.id} value={entry.id} className={dotClassName}>
          <AccordionTrigger>
            <EntryHeading entry={entry} />
          </AccordionTrigger>
          <AccordionContent className="pt-2 text-sm text-muted-foreground">
            {entry.description}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function StaticTimeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className={cn("flex flex-col", lineClassName)}>
      {entries.map((entry) => (
        <li key={entry.id} className={cn("flex pr-6", dotClassName)}>
          <h3 className="contents">
            <EntryHeading entry={entry} />
          </h3>
        </li>
      ))}
    </ol>
  );
}
