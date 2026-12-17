"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { quizzes, resultPath, type Answers, type QuizId } from "@/data/diagnoses";
import { measure } from "@/lib/measurement";
import { diagnosisConditions } from "@/lib/brokerProjection";
import { monthlyCap } from "@/lib/rewards";
import { parseYen } from "@/lib/yenInput";
import { saveConditions } from "./useConditions";

function Choice({label, selected, disabled, onChoose}: {
  label:string; selected:boolean; disabled:boolean; onChoose:()=>void;
}) {
  return <button type="button" disabled={disabled} aria-pressed={selected}
    onClick={event => { if (event.detail < 2) onChoose(); }}>
    <span>{label}</span><b aria-hidden="true">{selected ? "✓" : "›"}</b>
  </button>;
}

export default function QuizWizard({id, initial, editStep}: {id: QuizId; initial: Answers; editStep: number}) {
  const router = useRouter();
  const quiz = quizzes[id];
  const editing = editStep >= 0;
  const [step, setStep] = useState(editing ? editStep : 0);
  const [answers, setAnswers] = useState(initial);
  const [amountError, setAmountError] = useState("");
  const [finishing, setFinishing] = useState(false);
  const started = useRef(false);
  const complete = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const focusNext = useRef(false);
  const question = quiz.questions[step];
  useEffect(() => {
    if (focusNext.current) {
      heading.current?.focus({preventScroll:true});
      focusNext.current = false;
    }
  }, [step]);

  function choose(value: string) {
    if (complete.current) return;
    setAmountError("");
    if (!editing && !started.current) {
      started.current = true;
      measure("diagnosis_start", {diagnosis_type:id});
    }
    const next = {...answers, [question.id]:value};
    setAnswers(next);
    if (!editing && step < quiz.questions.length - 1) {
      focusNext.current = true;
      setStep(step + 1);
      return;
    }
    complete.current = true;
    setFinishing(true);
    if (id === "style") saveConditions(diagnosisConditions(next.card,next.amount));
    if (id === "continue-style") saveConditions({amount:next.amount === "unsure" ? "" : next.amount});
    if (editing) measure("diagnosis_refine", {diagnosis_type:id, placement:"answer_edit"});
    else measure("diagnosis_complete", {diagnosis_type:id});
    router.push(resultPath(id) + "?" + new URLSearchParams({v:"2", ...next}));
  }

  function back() {
    focusNext.current = true;
    setStep(step - 1);
  }
  return <main className={"quizShell quizFlow theme-"+id}>
    <nav className="quizCrumb" aria-label="パンくず"><Link href="/shindan">診断一覧</Link> ／ {quiz.title}</nav>
    <div className="quizPanel"><header className="quizPanelHead"><h1><span aria-hidden="true">{quiz.icon}</span> {quiz.title}</h1><p>{editing ? "回答の変更" : (step+1)+" / "+quiz.questions.length+" 問"}</p></header>
      <div className="quizTrack" aria-hidden="true">{quiz.questions.map((q,i) => <i key={q.id} className={i <= step ? "filled" : ""}/>)}</div>
      <div className="quizBody"><h2 tabIndex={-1} ref={heading}><span className="sr-only">第{step+1}問。 </span>{question.title}</h2>
        <div className="quizHint"><Image src="/mame-bird.webp" alt="まめ" width={48} height={48}/><p>{question.help}</p></div>
        {question.id === "card" ? <div className="quizOptions"><label className="quizCardSelect">カード名を選ぶ
          <select value="" onChange={e=>choose(e.target.value)}><option disabled value="">{question.options.find(([key])=>key===answers.card)?.[1] ?? "券種を選択してください"}</option>
            {question.options.filter(([key])=>key!=="none").map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
          <Link className="cashQuizLink" href="/compare/nisa/cash">カードを作らずに積み立てたい →</Link>
          <Choice label="指定せずに探す" disabled={finishing} selected={answers.card==="none"} onChoose={()=>choose("none")}/>
        </div> : <div className={question.id === "amount" ? "quizOptions quizAmounts" : "quizOptions"}>{question.options.map(([key,label]) => <Choice key={key} label={label} disabled={finishing} selected={answers[question.id] === key} onChoose={()=>choose(key)}/>)}</div>}
        {question.id === "amount" && <form className="quizCustomAmount" onSubmit={event => {
          event.preventDefault();
          const input = event.currentTarget.elements.namedItem("amount") as HTMLInputElement;
          const yen = parseYen(input.value, 100, monthlyCap);
          if (yen === null) {
            setAmountError("100〜100,000円の範囲で、1円単位の金額を入力してください。");
            input.focus();
          } else choose(String(yen));
        }}>
          <label htmlFor="custom-monthly">自分で入力する（月額・円）</label>
          <div><input id="custom-monthly" name="amount" type="text" inputMode="numeric" autoComplete="off"
            placeholder="例：12,500" defaultValue={answers.amount === "unsure" ? "" : answers.amount}
            aria-invalid={!!amountError} aria-describedby="amount-guide" onChange={()=>setAmountError("")}/>
            <button className="quizPrimary" type="submit">{editing ? "結果を更新" : "次へ →"}</button></div>
          <small id="amount-guide" aria-live="polite">{amountError || "100〜100,000円・1円単位"}</small>
        </form>}
        <div className="quizControls">{editing ? <Link href={resultPath(id)+"?"+new URLSearchParams({v:"2",...initial})}>変更せず結果に戻る</Link> : step > 0 ? <button disabled={finishing} type="button" onClick={back}>← 前の質問へ</button> : <Link href="/shindan">← 診断一覧へ</Link>}
          <small role="status">{finishing ? "結果を表示中…" : editing || step === quiz.questions.length-1 ? "選ぶと結果を表示します" : "選ぶと次に進みます"}</small></div>
      </div></div>
  </main>;
}
