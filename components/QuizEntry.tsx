import { cleanAnswers, type QuizId } from "@/data/diagnoses";
import QuizWizard from "./QuizWizard";

export type QuizPageProps = {searchParams: Promise<Record<string, string | string[] | undefined>>};

export default async function QuizEntry({id, searchParams}: QuizPageProps & {id: QuizId}) {
  const params = await searchParams;
  const initial = params.edit === "1" ? cleanAnswers(id, params) : {};
  return <QuizWizard key={id + JSON.stringify(initial)} id={id} initial={initial}/>;
}
