import AccountDetail, { accountMeta } from "@/components/AccountDetail";

export const metadata = accountMeta("monex");

export default function Page() {
  return <AccountDetail id="monex" />;
}
