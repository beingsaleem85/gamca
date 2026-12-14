import Link from "next/link";
import { Fragment } from "react";

/** Renders plain text with inline [text](/path) links. Only site-relative links are allowed. */
export default function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(<Fragment key={i++}>{text.slice(last, match.index)}</Fragment>);
    parts.push(
      <Link key={i++} href={match[2]} className="text-amber-700 font-semibold underline hover:text-amber-800">
        {match[1]}
      </Link>
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(<Fragment key={i++}>{text.slice(last)}</Fragment>);
  return <>{parts}</>;
}

/** Strips [text](/path) link markup for use in schema and meta text. */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1");
}
