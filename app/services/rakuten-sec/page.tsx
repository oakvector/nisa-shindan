import AccountDetail, { accountMeta } from "@/components/AccountDetail";

export const metadata = accountMeta("rakuten");

export default function Page() {
  return <AccountDetail id="rakuten" />;
}
