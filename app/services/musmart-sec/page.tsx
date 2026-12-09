import AccountDetail, { accountMeta } from "@/components/AccountDetail";

export const metadata = accountMeta("musmart");

export default function Page() {
  return <AccountDetail id="musmart" />;
}
