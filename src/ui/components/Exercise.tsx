import { useMemo, useState } from 'preact/hooks';
import type { Exercise as Ex, Hints, McqExercise, NumericAnswerSpec, Misconception } from '../../content/types';
import { gradeMcq, gradeNumeric, gradeSteps, type MultiStepGrade, type NumericGrade, type McqGrade } from '../../grading/grade';
import { Inline } from './Markup';
import { Figure } from './Blocks';
import { actions, useData } from '../../app/state';
import type { AttemptMode, Support } from '../../progress/types';
import { drawParams, newSeed } from '../../lib/rng';
import { CopyContext } from './CopyContext';

export interface ExerciseResult { correct: boolean; support: Support; dontKnow?: boolean }

interface Props {
  node: string;
  nodeTitle: string;
  version: number;
  ex: Ex;
  mode: AttemptMode;
  index?: number;
  /** assessment: hide feedback until the parent reveals it */
  showFeedback?: boolean;
  allowDontKnow?: boolean;
  onResult?: (r: ExerciseResult) => void;
  /** lock after one graded answer (assessment, readiness, review, diagnostic) */
  single?: boolean;
}

const HINT_LABELS = ['Conceptual cue', 'Choosing a relationship', 'A partial step', 'Full solution'];

function supportFor(level: number): Support {
  return level >= 4 ? 'revealed' : level > 0 ? 'hinted' : 'independent';
}

export function ExerciseCard(p: Props) {
  const data = useData();
  const seedKey = `${p.node}:${p.ex.id}`;
  const [localSeed, setLocalSeed] = useState<number | null>(null);
  const seed = p.ex.kind === 'param' ? (localSeed ?? data.seeds[seedKey] ?? hashSeed(seedKey)) : undefined;

  // resolve parameterised exercises to concrete prompt/answer
  const resolved = useMemo(() => {
    if (p.ex.kind !== 'param') return null;
    const vals = drawParams(p.ex.params, seed!);
    return p.ex.generate(vals);
  }, [p.ex, seed]);

  const prompt = resolved ? resolved.prompt : p.ex.prompt;
  const hints: Hints = resolved ? resolved.hints : p.ex.hints;
  const hintsAllowed = p.mode === 'learn' || p.mode === 'review';

  const [hintLevel, setHintLevel] = useState(0);
  const [input, setInput] = useState('');
  const [stepInputs, setStepInputs] = useState<Record<string, string>>({});
  const [chosen, setChosen] = useState<string[]>([]);
  const [openText, setOpenText] = useState('');
  const [rubricChecks, setRubricChecks] = useState<boolean[]>([]);
  const [rubricShown, setRubricShown] = useState(false);
  const [confidence, setConfidence] = useState<1 | 2 | 3 | undefined>(undefined);
  const [numGrade, setNumGrade] = useState<NumericGrade | null>(null);
  const [msGrade, setMsGrade] = useState<MultiStepGrade | null>(null);
  const [mcqGrade, setMcqGrade] = useState<McqGrade | null>(null);
  const [openDone, setOpenDone] = useState<null | { met: number; total: number }>(null);
  const [locked, setLocked] = useState(false);
  const [dontKnow, setDontKnow] = useState(false);

  const showFb = p.showFeedback ?? (p.mode !== 'assess');
  const state = locked && showFb ? (isCorrect() ? 'correct' : 'incorrect') : undefined;

  function isCorrect() {
    if (dontKnow) return false;
    if (numGrade) return numGrade.status === 'correct';
    if (msGrade) return msGrade.status === 'correct';
    if (mcqGrade) return mcqGrade.correct;
    if (openDone) return openDone.met === openDone.total;
    return false;
  }

  const record = (correct: boolean, response: string, tag?: Parameters<typeof actions.recordAttempt>[1]) => {
    const support = supportFor(hintLevel);
    actions.recordAttempt({ node: p.node, ex: p.ex.id, cv: p.version, seed, mode: p.mode, correct, support, hintLevel, response, tag: tag?.tag, confidence }, tag);
    p.onResult?.({ correct, support });
    if (p.single || p.mode === 'assess') setLocked(true);
    else if (correct) setLocked(true);
  };

  const submitNumeric = (spec: NumericAnswerSpec, mis: Misconception[] | undefined) => {
    const g = gradeNumeric(input, spec, mis);
    setNumGrade(g);
    if (g.status === 'invalid') return; // format problem: not an attempt
    record(g.status === 'correct', input, g.status === 'incorrect' && g.diagnosis?.confidence === 'specific' ? { tag: g.diagnosis.tag, message: `${p.nodeTitle}: ${g.diagnosis.message}` } : undefined);
  };

  const submitSteps = () => {
    if (p.ex.kind !== 'multistep') return;
    const g = gradeSteps(stepInputs, p.ex.steps);
    setMsGrade(g);
    if (g.status === 'invalid') return;
    record(g.status === 'correct', JSON.stringify(stepInputs), g.firstWrong ? { tag: g.firstWrong.tag, message: `${p.nodeTitle}: ${g.firstWrong.message}` } : undefined);
  };

  const submitMcq = () => {
    const g = gradeMcq(p.ex as McqExercise, chosen);
    setMcqGrade(g);
    if (g.status === 'invalid') return;
    record(g.correct, chosen.join(','));
  };

  const iDontKnow = () => {
    setDontKnow(true);
    setLocked(true);
    actions.recordAttempt({ node: p.node, ex: p.ex.id, cv: p.version, seed, mode: p.mode, correct: false, support: 'independent', hintLevel: 0, response: '(I do not know)', dontKnow: true });
    p.onResult?.({ correct: false, support: 'independent', dontKnow: true });
  };

  const retry = () => {
    setLocked(false); setNumGrade(null); setMsGrade(null); setMcqGrade(null); setOpenDone(null); setRubricShown(false);
  };

  const newNumbers = () => {
    // draw a new seed whose numbers differ from the current ones (small parameter grids can repeat by chance)
    let s = newSeed();
    if (p.ex.kind === 'param' && seed !== undefined) {
      const same = (a: Record<string, number>, b: Record<string, number>) => Object.keys(a).every((k) => a[k] === b[k]);
      const cur = drawParams(p.ex.params, seed);
      for (let k = 0; k < 20 && same(drawParams(p.ex.params, s), cur); k++) s = newSeed();
    }
    setLocalSeed(s);
    actions.setSeed(seedKey, s);
    setInput(''); setHintLevel(0); retry();
  };

  const canEdit = !locked;
  const ex = p.ex;
  const answerSpec = ex.kind === 'numeric' ? ex.answer : resolved?.answer;
  const mis = ex.kind === 'numeric' ? ex.misconceptions : resolved?.misconceptions;

  return (
    <article class="exercise" data-state={state} aria-labelledby={`${p.node}-${ex.id}-h`}>
      <div class="exercise-head">
        <h4 id={`${p.node}-${ex.id}-h`} class="eyebrow">{p.index !== undefined ? `Item ${p.index + 1} · ` : ''}{formatLabel(ex)}{'  '}· {'●'.repeat(ex.difficulty)}<span class="sr-only"> difficulty {ex.difficulty} of 3</span></h4>
        <div class="btn-row">
          {ex.kind === 'param' && p.mode !== 'assess' && <button type="button" class="btn quiet" onClick={newNumbers} title="Generate new numbers; earlier attempts are kept">New numbers</button>}
          <CopyContext text={() => `Lesson: ${p.nodeTitle}\nExercise ${ex.id}:\n${plain(prompt)}\nMy answer: ${input || chosen.join(', ') || openText || JSON.stringify(stepInputs)}`} />
        </div>
      </div>
      <div class="exercise-prompt"><Inline text={prompt} /></div>
      {ex.figure && <Figure f={ex.figure} />}

      {(ex.kind === 'numeric' || ex.kind === 'param') && answerSpec && (
        <form class="answer-row" onSubmit={(e) => { e.preventDefault(); if (canEdit) submitNumeric(answerSpec, mis); }}>
          <label for={`${p.node}-${ex.id}-in`}>{(ex.kind === 'numeric' || ex.kind === 'param') && ex.label ? ex.label : 'Answer'}</label>
          <input id={`${p.node}-${ex.id}-in`} type="text" inputMode="decimal" autoComplete="off" spellcheck={false} value={input} disabled={!canEdit}
            onInput={(e) => setInput((e.target as HTMLInputElement).value)} placeholder={answerSpec.unit ? `number and unit, e.g. 2,5 ${answerSpec.expressIn ?? answerSpec.unit}` : 'number'} aria-describedby={`${p.node}-${ex.id}-fb`} />
          <button class="btn" type="submit" disabled={!canEdit || !input.trim()}>Check</button>
        </form>
      )}

      {ex.kind === 'multistep' && (
        <form class="steps-ms" onSubmit={(e) => { e.preventDefault(); if (canEdit) submitSteps(); }}>
          {ex.steps.map((s, i) => {
            const sg = msGrade?.steps.find((x) => x.stepId === s.id)?.grade;
            return (
              <div class="step-ms" key={s.id} data-status={showFb && msGrade && msGrade.status !== 'invalid' ? sg?.status : undefined}>
                <label for={`${p.node}-${ex.id}-${s.id}`}><strong>Step {i + 1}.</strong> <Inline text={s.prompt} /></label>
                <div class="answer-row">
                  {s.label && <span class="mono">{s.label}</span>}
                  <input id={`${p.node}-${ex.id}-${s.id}`} type="text" inputMode="decimal" autoComplete="off" value={stepInputs[s.id] ?? ''} disabled={!canEdit} onInput={(e) => setStepInputs({ ...stepInputs, [s.id]: (e.target as HTMLInputElement).value })} />
                </div>
                {sg && (sg.status === 'invalid' || showFb) && <p class="small" role="status">{sg.interpretation && <span class="muted">({sg.interpretation}) </span>}<Inline text={sg.message} /></p>}
              </div>
            );
          })}
          <div><button class="btn" type="submit" disabled={!canEdit}>Check all steps</button></div>
        </form>
      )}

      {ex.kind === 'mcq' && (
        <form onSubmit={(e) => { e.preventDefault(); if (canEdit) submitMcq(); }} class="stack">
          <ul class="options" role={ex.multi ? 'group' : 'radiogroup'} aria-labelledby={`${p.node}-${ex.id}-h`}>
            {ex.options.map((o) => {
              const exp = mcqGrade?.explanations.find((x) => x.id === o.id);
              return (
                <li key={o.id}>
                  <label>
                    <input type={ex.multi ? 'checkbox' : 'radio'} name={`${p.node}-${ex.id}`} value={o.id} disabled={!canEdit} checked={chosen.includes(o.id)}
                      onChange={() => setChosen(ex.multi ? (chosen.includes(o.id) ? chosen.filter((c) => c !== o.id) : [...chosen, o.id]) : [o.id])} />
                    <span>
                      <Inline text={o.text} />
                      {exp && showFb && locked && (exp.chosen || exp.correct) && (
                        <span class="explain"><span class="mark">{exp.correct ? '✓ Correct option. ' : '✗ Not correct. '}</span><Inline text={exp.text} /></span>
                      )}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
          {ex.multi && <p class="small muted">Select all that apply.</p>}
          <div><button class="btn" type="submit" disabled={!canEdit || chosen.length === 0}>Check</button></div>
        </form>
      )}

      {ex.kind === 'open' && (
        <div class="stack">
          <label for={`${p.node}-${ex.id}-open`} class="small">Your explanation</label>
          <textarea id={`${p.node}-${ex.id}-open`} value={openText} disabled={!!openDone} onInput={(e) => setOpenText((e.target as HTMLTextAreaElement).value)} />
          {!rubricShown && <div><button class="btn secondary" type="button" disabled={openText.trim().length < 20} onClick={() => { setRubricShown(true); setRubricChecks(ex.rubric.map(() => false)); }}>Compare with the self-check rubric</button></div>}
          {rubricShown && (
            <div class="notice">
              <strong>Self-check rubric</strong>
              <p class="small muted">This is not automatic grading. Tick each criterion your explanation genuinely meets.</p>
              <ul class="rubric">
                {ex.rubric.map((c, i) => (
                  <li key={i}><label><input type="checkbox" disabled={!!openDone} checked={rubricChecks[i]} onChange={() => setRubricChecks(rubricChecks.map((v, j) => (j === i ? !v : v)))} /> <span><Inline text={c} /></span></label></li>
                ))}
              </ul>
              {!openDone && <div><button class="btn" type="button" onClick={() => { const met = rubricChecks.filter(Boolean).length; setOpenDone({ met, total: ex.rubric.length }); record(met === ex.rubric.length, `self-assessed ${met}/${ex.rubric.length}: ${openText}`); }}>Record self-assessment</button></div>}
              {openDone && <details open><summary>Model answer</summary><p><Inline text={ex.modelAnswer} /></p></details>}
            </div>
          )}
        </div>
      )}

      {p.allowDontKnow && !locked && <div><button class="btn quiet" type="button" onClick={iDontKnow}>I do not know</button></div>}

      {!locked && p.mode !== 'assess' && p.mode !== 'diagnostic' && ex.kind !== 'open' && (
        <div class="confidence" role="group" aria-label="How confident are you?">
          <span class="muted">Confidence (optional):</span>
          {([1, 2, 3] as const).map((c) => <button key={c} type="button" aria-pressed={confidence === c} onClick={() => setConfidence(confidence === c ? undefined : c)}>{['guessing', 'fairly sure', 'certain'][c - 1]}</button>)}
        </div>
      )}

      <div id={`${p.node}-${ex.id}-fb`} aria-live="polite">
        {numGrade && (numGrade.status === 'invalid' || showFb) && (
          <div class="feedback" data-status={numGrade.status}>
            {numGrade.interpretation && <span class="small muted">I {numGrade.interpretation}.</span>}
            <span><Inline text={numGrade.message} /></span>
            {numGrade.status === 'incorrect' && numGrade.diagnosis && <span class="small"><strong>{numGrade.diagnosis.confidence === 'specific' ? 'Likely cause: ' : 'Possible cause: '}</strong><Inline text={numGrade.diagnosis.message} /></span>}
            {numGrade.status === 'incorrect' && (p.mode !== 'learn' || hintLevel >= 4) && <span class="small">Expected: <span class="mono">{numGrade.expectedText}</span></span>}
          </div>
        )}
        {msGrade && showFb && msGrade.status !== 'invalid' && (
          <div class="feedback" data-status={msGrade.status}>
            <span>{msGrade.status === 'correct' ? 'All steps correct.' : <Inline text={msGrade.firstWrong!.message} />}</span>
          </div>
        )}
        {mcqGrade && showFb && mcqGrade.status !== 'invalid' && <div class="feedback" data-status={mcqGrade.correct ? 'correct' : 'incorrect'}><span>{mcqGrade.correct ? 'Correct.' : 'Not correct — read the explanations above.'}</span></div>}
        {locked && !showFb && <div class="feedback" data-status="invalid"><span>Answer recorded. Results appear when you finish the set.</span></div>}
        {dontKnow && <div class="feedback" data-status="invalid"><span>Recorded as “I do not know”. That is useful information, not a failure.</span></div>}
      </div>

      {hintsAllowed && (
        <div class="stack">
          {[hints.concept, hints.relation, hints.partial, hints.solution].slice(0, hintLevel).map((h, i) => h && (
            <div class="hint" key={i}><span class="eyebrow">Hint {i + 1}: {HINT_LABELS[i]}</span><Inline text={h} /></div>
          ))}
          <div class="btn-row">
            {hintLevel < 4 && !(locked && isCorrect()) && (
              <button type="button" class="btn quiet" onClick={() => setHintLevel(hintLevel + 1)}>
                {hintLevel === 3 ? 'Reveal full solution' : `Show hint ${hintLevel + 1} of 4`}
              </button>
            )}
            {locked && !isCorrect() && p.mode === 'learn' && <button type="button" class="btn secondary" onClick={retry}>Try again</button>}
            {hintLevel > 0 && <span class="small muted">{hintLevel >= 4 ? 'Solution revealed: further answers count as “revealed”, not as independent evidence.' : 'Hints used: a correct answer now counts as “hinted”.'}</span>}
          </div>
        </div>
      )}
    </article>
  );
}

function formatLabel(ex: Ex): string {
  const f = ex.format ?? (ex.kind === 'mcq' ? 'conceptual' : ex.kind === 'open' ? 'explanation' : ex.kind === 'multistep' ? 'multi-step' : 'numerical');
  return ({ conceptual: 'Concept question', numerical: 'Numerical problem', graph: 'Graph interpretation', diagram: 'Diagram interpretation', prediction: 'Prediction', 'multi-step': 'Multi-step problem', explanation: 'Explain in words' } as Record<string, string>)[f] ?? f;
}

export function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function plain(s: string): string {
  return s.replace(/\{[gl]:[^|]+\|([^}]+)\}/g, '$1').replace(/\*\*/g, '');
}
