import { TitlePill } from "@/components/shell/title-pill";

export function Greeting({ sentence, title }: { sentence: string; title: string | null }) {
  return (
    <div className="greeting">
      <h1>{sentence}</h1>
      {title ? <TitlePill title={title} tone="sky" /> : null}
    </div>
  );
}
