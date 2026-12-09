import Link from "next/link";
import { topics, type Topic } from "@/data/accounts";

const symbols: Record<Topic, string> = { nisa: "🌱", stocks: "🏢", fx: "⇄" };

export default function TopicNav({ selected }: { selected: Topic }) {
  return <nav className="topicnav" aria-label="比較したい目的">
    {(Object.keys(topics) as Topic[]).map(key =>
      <Link key={key} className={"topic-" + key} href={"/compare/" + key} aria-current={key === selected ? "page" : undefined}>
        <span className="topicIcon" aria-hidden="true">{symbols[key]}</span>
        <span>{topics[key].label}</span>
      </Link>
    )}
  </nav>;
}
