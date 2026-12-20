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

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > 40);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  return scrolled;
}

/**
 * Sits under the nav and shrinks to a slim strip once the page scrolls. The
 * outer box keeps its height, so shrinking never moves the page. On phones the
 * strip has room for the availability only.
 */
export function StatusBar() {
  const time = useLondonTime();
  const slim = useScrolled();
  return (
    <div className="pointer-events-none h-[4.25rem] sm:h-11">
      <div
        className={`pointer-events-auto flex items-center overflow-hidden border-b border-border bg-background/90 text-muted backdrop-blur-md transition-[height,font-size] duration-300 ease-out ${slim ? "h-8 text-xs" : "h-full text-[0.8125rem]"}`}
      >
        <div className="mx-auto w-full max-w-[84rem] px-5 sm:flex sm:items-center sm:px-8">
          <div
            className={`flex items-center gap-x-8 overflow-hidden transition-[height,opacity,visibility] duration-300 ease-out sm:visible sm:h-auto sm:opacity-100 ${slim ? "invisible h-0 opacity-0" : "h-6 opacity-100"}`}
          >
            <span>{person.location}</span>
            <span className="tabular-nums">
              <span className="inline-block min-w-[5ch]">{time}</span> London time
            </span>
          </div>
          <span className="flex items-center gap-2.5 text-foreground sm:ml-auto">
            <span aria-hidden="true" className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-accent" />
            {person.availability}
          </span>
        </div>
      </div>
    </div>
  );
}
