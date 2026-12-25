import "server-only";
import hljs from "highlight.js";
import { ChevronRight } from "lucide-react";
import { CopyButton } from "./Controls";

type Props = { title?: string; language?: string; code: string };

export function CodeSnippet({ title, language = "plaintext", code }: Props) {
  if (!hljs.getLanguage(language)) throw Error(`Unknown code language: ${language}`);
  const html = hljs.highlight(code, { language }).value;
  return (
    <details className="snippet group">
      <summary className="flex min-h-12 items-center gap-3 px-4 text-sm">
        <ChevronRight size={16} className="shrink-0 group-open:rotate-90" aria-hidden />
        {title || "Code"}
        <span className="ml-auto font-mono text-xs text-muted">{language}</span>
      </summary>
      <div className="flex justify-end border-t border-divider"><CopyButton code={code} /></div>
      <pre tabIndex={0} aria-label={title || language}>
        <code className="hljs" dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </details>
  );
}
