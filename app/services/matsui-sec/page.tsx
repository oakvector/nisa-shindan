import AccountDetail, { accountMeta } from "@/components/AccountDetail";

export const metadata = accountMeta("matsui");

export default function Page() {
  return <AccountDetail id="matsui" />;
}
