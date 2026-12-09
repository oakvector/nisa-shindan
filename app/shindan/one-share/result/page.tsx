import QuizResult from "@/components/QuizResult";
import type { QuizPageProps } from "@/components/QuizEntry";

export const metadata = {title:"1株デビュー診断の結果", robots:{index:false,follow:true}};

export default async function Page({searchParams}: QuizPageProps) {
  return <QuizResult id="one-share" raw={await searchParams}/>;
}
