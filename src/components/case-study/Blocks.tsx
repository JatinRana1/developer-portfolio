import type { ReactNode } from "react";
import type { Figure } from "@/lib/projects";
import { ScreenshotViewer } from "./Media";

type Decision = {
  context: string;
  options: string[];
  choice: string;
  rationale: string;
  tradeOff: string;
};

export function TechnicalDecision({ context, options, choice, rationale, tradeOff }: Decision) {
  return (
    <aside className="study-note">
      <strong>{choice}</strong>
      <p>{context}</p>
      <p>Alternatives — {options.join(", ")}</p>
      <p>{rationale}</p>
      <p>Trade-off — {tradeOff}</p>
    </aside>
  );
}

export function Callout({ title, children }: { title: string; children: ReactNode }) {
  return <aside className="study-note"><strong>{title}</strong>{children}</aside>;
}

export function FeatureList({ items }: { items: string[] }) {
  return <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

type Screen = {
  id: string;
  title: string;
  screenshot: Figure;
  purpose: string;
  functionality: string;
  backendImplementation: string;
  databaseRelationships: string;
  validations: string;
  decisions: Decision[];
};

export function ScreenWalkthrough(screen: Screen) {
  return (
    <section>
      <h3 id={screen.id}>{screen.title}</h3>
      <p>{screen.purpose}</p>
      <ScreenshotViewer {...screen.screenshot} />
      <dl className="grid gap-6 sm:grid-cols-2">
        {[
          ["User actions", screen.functionality],
          ["Backend implementation", screen.backendImplementation],
          ["Tables and relationships", screen.databaseRelationships],
          ["Validation rules", screen.validations],
        ].map(([label, value]) => (
          <div key={label}><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      {screen.decisions.map((item) => <TechnicalDecision key={item.choice} {...item} />)}
    </section>
  );
}

export function ProjectMetrics({ items }: { items: [number | string, string][] }) {
  return (
    <dl className="study-metrics">
      {items.map(([value, label]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
