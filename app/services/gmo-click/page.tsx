import AccountDetail, { accountMeta } from "@/components/AccountDetail";

export const metadata = accountMeta("click");

export default function Page() {
  return <AccountDetail id="click" />;
}
