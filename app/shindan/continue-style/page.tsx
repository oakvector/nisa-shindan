import QuizEntry, { type QuizPageProps } from "@/components/QuizEntry";
import { quizzes, quizPath } from "@/data/diagnoses";
import { pageMeta } from "@/lib/seo";

const id = "continue-style";
export const metadata = pageMeta(quizzes[id].title, quizzes[id].description, quizPath(id));

export default function Page(props: QuizPageProps) {
  return <QuizEntry id={id} {...props}/>;
}
