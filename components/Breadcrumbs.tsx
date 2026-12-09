import { origin } from "@/lib/seo";
type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  structured?: boolean;
};

export default function Breadcrumbs({ items, structured = true }: BreadcrumbsProps) {
  if (!items.length) return null;

  return (
    <nav aria-label="パンくず" className="mb-6">
      {structured && <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context":"https://schema.org", "@type":"BreadcrumbList",
        itemListElement: items.map((item,i)=>({ "@type":"ListItem",position:i+1,name:item.label,...(item.href ? {item:origin+item.href} : {}) })),
      }).replace(/</g,"\\u003c")}}/>}
      <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <a href={item.href} className="transition hover:text-slate-900 hover:underline">
                  {item.label}
                </a>
              ) : (
                <span className={isLast ? "font-medium text-slate-700" : ""}>
                  {item.label}
                </span>
              )}

              {!isLast && <span className="text-slate-400">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}