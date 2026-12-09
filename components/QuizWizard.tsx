"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { quizzes, resultPath, type Answers, type QuizId } from "@/data/diagnoses";
import { measure } from "@/lib/measurement";
import { saveConditions } from "./useConditions";

const cardGroups = [
  {name:"三井住友・楽天・au PAY", ids:["smbc-nl","rakuten","au-pay"]},
  {name:"JCB・三菱UFJ", ids:["jcb-s","jcb-w","mufg"]},
  {name:"dカード・マネックス", ids:["d-card","d-gold-u","monex"]},
];

function Choice({label, selected, disabled, onChoose}: {
  label:string; selected:boolean; disabled:boolean; onChoose:()=>void;
}) {
  return <button type="button" disabled={disabled} aria-pressed={selected}
    onClick={event => { if (event.detail < 2) onChoose(); }}>
    <span>{label}</span><b aria-hidden="true">{selected ? "✓" : "›"}</b>
  </button>;
}

export default function QuizWizard({id, initial}: {id: QuizId; initial: Answers}) {
  const router = useRouter();
  const quiz = quizzes[id];
  const [step, setStep] = useState(0);
  const [group, setGroup] = useState<number | null>(null);
  const [answers, setAnswers] = useState(initial);
  const [finishing, setFinishing] = useState(false);
  const started = useRef(false);
  const complete = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef(false);
  const question = quiz.questions[step];
  const cardMenu = question.id === "card" && group === null;
  const options = question.id === "card" && group !== null
    ? question.options.filter(([key]) => cardGroups[group].ids.includes(key)) : question.options;

  useEffect(() => {
    if (focusNext.current) {
      heading.current?.focus({preventScroll:true});
      focusNext.current = false;
    }
  }, [step, group]);

  function choose(value: string) {
    if (complete.current) return;
    if (!started.current) {
      started.current = true;
      measure("diagnosis_start", {diagnosis_type:id});
    }
    const next = {...answers, [question.id]:value};
    setAnswers(next);
    if (step < quiz.questions.length - 1) {
      focusNext.current = true;
      setStep(step + 1);
      setGroup(null);
      return;
    }
    complete.current = true;
    setFinishing(true);
    if (id === "style" || id === "continue-style") {
      saveConditions({...(id === "style" ? {card:next.card === "none" ? "" : next.card} : {}),
        ...(next.amount !== "unsure" ? {amount:next.amount} : {})});
    }
    measure("diagnosis_complete", {diagnosis_type:id});
    router.push(resultPath(id) + "?" + new URLSearchParams({v:"2", ...next}));
  }

  function back() {
    focusNext.current = true;
    if (group !== null) setGroup(null);
    else setStep(step - 1);
  }
  return <main className={"quizShell quizFlow theme-"+id}>
    <nav className="quizCrumb" aria-label="パンくず"><Link href="/shindan">診断一覧</Link> ／ {quiz.title}</nav>
    <div className="quizPanel"><header className="quizPanelHead"><h1><span aria-hidden="true">{quiz.icon}</span> {quiz.title}</h1><p>{step+1} / {quiz.questions.length} 問</p></header>
      <div className="quizTrack" aria-hidden="true">{quiz.questions.map((q,i) => <i key={q.id} className={i <= step ? "filled" : ""}/>)}</div>
      <div className="quizBody"><h2 tabIndex={-1} ref={heading}><span className="sr-only">第{step+1}問。 </span>{question.id === "card" && group !== null ? "手元のカードの名前は？" : question.title}</h2>
        <div className="quizHint"><Image src="/mame-bird.webp" alt="まめ" width={48} height={48}/><p>{question.help}</p></div>
        <div className="quizOptions">{cardMenu ? <>
          {cardGroups.map((g,i) => <Choice key={g.name} label={g.name} disabled={finishing} selected={g.ids.includes(answers.card)} onChoose={()=>{focusNext.current=true;setGroup(i);}}/>)}
          <Choice label="指定せずに探す" disabled={finishing} selected={answers.card === "none"} onChoose={()=>choose("none")}/>
        </> : options.map(([key,label]) => <Choice key={key} label={label} disabled={finishing} selected={answers[question.id] === key} onChoose={()=>choose(key)}/>)}</div>
        <div className="quizControls">{step > 0 || group !== null ? <button disabled={finishing} type="button" onClick={back}>← {group !== null ? "カードのグループへ" : "前の質問へ"}</button> : <Link href="/shindan">← 診断一覧へ</Link>}
          <small role="status">{finishing ? "結果を表示中…" : step === quiz.questions.length-1 ? "選ぶと結果を表示します" : "選ぶと次に進みます"}</small></div>
      </div></div>
  </main>;
}
