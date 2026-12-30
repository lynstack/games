import type { Fact } from "@/games/game.ts";

/** What to know of a game before anything else, at a glance. */
export function GameFacts(props: { readonly facts: readonly Fact[] }) {
  return (
    <dl className="grid gap-x-8 gap-y-6 border-y border-border py-7 sm:grid-cols-2 lg:grid-cols-4">
      {props.facts.map(({ icon: Icon, name, value }) => (
        <div className="relative min-h-11 ps-15" key={name}>
          <dt className="text-sm text-muted-foreground">
            <span className="absolute start-0 top-0 grid size-11 place-items-center rounded-xl bg-card text-primary">
              <Icon className="size-5.5" />
            </span>
            {name}
          </dt>
          <dd className="font-medium text-pretty">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
