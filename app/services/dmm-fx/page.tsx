import FxDetail from "@/components/FxDetail";
import { fxServices } from "@/data/fx";
import { pageMeta } from "@/lib/seo";

const account = fxServices["dmm-fx"];
export const metadata = pageMeta(account.title, account.lead, "/services/" + account.slug);

export default function Page() {
  return <FxDetail slug={account.slug}/>;
}
