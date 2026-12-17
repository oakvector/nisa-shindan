import { cleanAnswers, quizzes, type QuizId } from "@/data/diagnoses";
import QuizWizard from "./QuizWizard";

export type QuizPageProps = {searchParams: Promise<Record<string, string | string[] | undefined>>};

export default async function QuizEntry({id, searchParams}: QuizPageProps & {id: QuizId}) {
  const params = await searchParams;
  const initial = params.edit === "1" ? cleanAnswers(id, params) : {};
  const questions = quizzes[id].questions;
  const editStep = Object.keys(initial).length === questions.length
    ? questions.findIndex(q => q.id === params.question) : -1;
  return <QuizWizard key={id + editStep + JSON.stringify(initial)} id={id} initial={initial} editStep={editStep}/>;
}
