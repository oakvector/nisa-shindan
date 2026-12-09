import AccountDetail, { accountMeta } from "@/components/AccountDetail";

export const metadata = accountMeta("fxneo");

export default function Page() {
  return <AccountDetail id="fxneo" />;
}
