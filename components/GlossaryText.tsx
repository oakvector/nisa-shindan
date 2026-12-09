import Link from "next/link";
import { termNames, type TermSlug } from "@/data/termNames";

const slugsByWord = new Map<string, TermSlug>();
for (const slug of Object.keys(termNames) as TermSlug[]) slugsByWord.set(termNames[slug], slug);
slugsByWord.set("投信", "fund");
slugsByWord.set("成行", "market-order");
slugsByWord.set("指値", "limit-order");
slugsByWord.set("寄付取引", "opening");
const words = [...slugsByWord.keys()].sort((a, b) => b.length - a.length);
const firstTerm = new RegExp(words.join("|"));

export default function GlossaryText({ text }: { text: string }) {
  const match = firstTerm.exec(text);
  if (!match) return text;

  const word = match[0];
  const slug = slugsByWord.get(word)!;
  return <>{text.slice(0, match.index)}<Link className="termLink" href={`/glossary/${slug}`} aria-label={`${word}の意味を用語集で読む`}>{word}</Link>{text.slice(match.index + word.length)}</>;
}
