import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { groups, terms } from "@/data/glossary";
import { termNames } from "@/data/termNames";
import { origin, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("初心者の投資用語集｜NISA・クレカ積立・国内株・FX", "証券口座やカードを比べるときに出てくる投資用語を、読み方、短い説明、取引の具体例から調べられます。", "/glossary");

export default function Glossary() {
  const structured = {
    "@context": "https://schema.org", "@type": "DefinedTermSet", "@id": origin + "/glossary",
    name: "初心者の投資用語集", inLanguage: "ja",
    hasDefinedTerm: terms.map(({ slug }) => ({ "@type": "DefinedTerm", name: termNames[slug], "@id": origin + "/glossary/" + slug })),
  };
  return <main className="editorial glossary">
    <Breadcrumbs items={[{ label: "ホーム", href: "/" }, { label: "投資用語集" }]} />
    <header className="glossaryIntro"><h1>初心者の投資用語集</h1><p>口座やカードを比べていて迷ったら、ここでひと休み。言葉を選ぶと、数字や注文画面の例で意味を確かめられます。</p></header>
    <nav className="termCategories" aria-label="分野から用語を探す">{Object.entries(groups).map(([key, g]) => <a key={key} href={"#" + key}>{g.name}</a>)}</nav>
    {Object.entries(groups).map(([key, g]) => <section className="termGroup" key={key} id={key}>
      <h2>{g.name}</h2>
      <ul>{terms.filter(t => t.group === key).map(t => <li key={t.slug}><Link href={"/glossary/" + t.slug}>
        <span className="termReading">{t.reading}</span><strong>{termNames[t.slug]}</strong><p>{t.definition}</p>
      </Link></li>)}</ul>
    </section>)}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }} />
  </main>;
}
