import type { ToolFeature } from "@/lib/tools/content"

export function FeatureList({ features }: { features: ToolFeature[] }) {
  return (
    <ul className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <li
          key={feature.title}
          className="flex h-full flex-col rounded-xl border border-border bg-card p-5 sm:p-6"
        >
          <h3 className="text-base font-semibold leading-snug text-card-foreground">
            {feature.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {feature.description}
          </p>
        </li>
      ))}
    </ul>
  )
}
