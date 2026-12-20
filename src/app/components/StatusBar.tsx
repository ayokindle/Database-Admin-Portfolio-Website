import { useEffect, useState } from "react";
import { person } from "@/content";

const london = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/London",
});

/** Empty until the page is running, because the HTML is built ahead of time. */
function useLondonTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(london.format(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

export function StatusBar() {
  const time = useLondonTime();
  return (
    <div className="border-b border-border font-mono text-[0.8125rem] text-muted">
      <div className="mx-auto flex max-w-[84rem] flex-wrap items-center gap-x-8 gap-y-1 px-5 py-3 sm:px-8">
        <span>{person.location}</span>
        <span className="tabular-nums">
          <span className="inline-block min-w-[5ch]">{time}</span> London time
        </span>
        <span className="flex items-center gap-2.5 text-foreground sm:ml-auto">
          <span aria-hidden="true" className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-accent" />
          {person.availability}
        </span>
      </div>
    </div>
  );
}
