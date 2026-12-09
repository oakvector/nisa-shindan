import AccountDetail, { accountMeta } from "@/components/AccountDetail";

export const metadata = accountMeta("sbi");

export default function Page() {
  return <AccountDetail id="sbi" />;
}
