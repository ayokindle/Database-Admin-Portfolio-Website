import { person } from "@/content";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <p className="mx-auto max-w-6xl px-5 py-8 text-muted sm:px-8">
        {person.name}, {person.location}
      </p>
    </footer>
  );
}
