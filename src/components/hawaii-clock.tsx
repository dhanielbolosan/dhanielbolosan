import { useEffect, useState } from "react";
import NumberFlow, { NumberFlowGroup } from "@number-flow/react";
import { profile } from "@/lib/site";

const CLOCK_TICK_MS = 1000;

const hawaiiTimeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: profile.timeZone,
  hour: "numeric",
  minute: "2-digit",
});

const readHawaiiTime = () => {
  const timeParts = hawaiiTimeFormatter.formatToParts(new Date());
  const partValue = (partType: Intl.DateTimeFormatPartTypes) =>
    timeParts.find((timePart) => timePart.type === partType)?.value ?? "";

  return {
    hour: Number(partValue("hour")),
    minute: Number(partValue("minute")),
    dayPeriod: partValue("dayPeriod"),
  };
};

export function HawaiiClock() {
  const [hawaiiTime, setHawaiiTime] = useState(readHawaiiTime);

  useEffect(() => {
    const tickInterval = setInterval(() => {
      const latestTime = readHawaiiTime();

      setHawaiiTime((currentTime) =>
        currentTime.minute === latestTime.minute &&
        currentTime.hour === latestTime.hour
          ? currentTime
          : latestTime,
      );
    }, CLOCK_TICK_MS);

    return () => clearInterval(tickInterval);
  }, []);

  return (
    <span className="inline-flex items-baseline text-muted-foreground tabular-nums">
      <NumberFlowGroup>
        <NumberFlow value={hawaiiTime.hour} />
        <span>:</span>
        <NumberFlow
          value={hawaiiTime.minute}
          format={{ minimumIntegerDigits: 2 }}
        />
      </NumberFlowGroup>
      <span className="ml-1">{hawaiiTime.dayPeriod}</span>
    </span>
  );
}
