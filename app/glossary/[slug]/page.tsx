import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { groups, terms, sources } from "@/data/glossary";
import { termNames } from "@/data/termNames";
import { origin, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return terms.map(({ slug }) => ({ slug }));
}
async function resolveTerm(params: Props["params"]) {
  const { slug } = await params;
  return terms.find(t => t.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const t = await resolveTerm(params);
  return pageMeta(termNames[t.slug] + "とは？ 意味と具体例", t.definition, "/glossary/" + t.slug);
}

export default async function TermPage({ params }: Props) {
  const t = await resolveTerm(params);
  const name = termNames[t.slug];
  const group = groups[t.group];
  const source = sources[t.source];
  const path = "/glossary/" + t.slug;
  const crumbs = [{ label: "ホーム", href: "/" }, { label: "投資用語集", href: "/glossary" }, { label: name, href: path }];
  const structured = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "DefinedTerm", "@id": origin + path, name, description: t.definition, inDefinedTermSet: { "@id": origin + "/glossary" } },
      { "@type": "BreadcrumbList", itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, name: crumb.label, item: origin + crumb.href })) },
    ],
  };
  return <main className="editorial glossary termPage">
    <Breadcrumbs structured={false} items={crumbs} />
    <article>
      <header className="glossaryIntro"><span className="termReading">{t.reading}</span><h1>{name}とは？</h1><p>{t.definition}</p></header>
      <section><h2>たとえば、こんな場面</h2><p>{t.example}</p></section>
      <section><h2>比較するときの見方</h2><p>{t.tip}</p><Link className="detailsLink" href={group.path}>{group.action} →</Link></section>
      <p className="termSource">出典　<a href={source.url}>{source.name}</a></p>
    </article>
    <nav className="termRelated" aria-label="関連する投資用語"><h2>同じ分野の言葉</h2>
      {terms.filter(other => other.group === t.group && other.slug !== t.slug).map(other => <Link key={other.slug} href={"/glossary/" + other.slug}>{termNames[other.slug]}</Link>)}
      <Link href={"/glossary#" + t.group}>用語一覧へ戻る</Link>
    </nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }} />
  </main>;
}
