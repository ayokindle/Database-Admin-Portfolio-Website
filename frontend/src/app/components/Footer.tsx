import { person } from "@/content";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <p className="mx-auto max-w-[84rem] px-5 py-8 font-mono text-[0.8125rem] text-muted sm:px-8">
        {person.name}, {person.location}
      </p>
    </footer>
  );
}
