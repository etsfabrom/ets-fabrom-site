import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, ClipboardCheck } from './GoogleIcons';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/wordpress/client';
import { DataState } from './Shared';
import { WorkspaceHeading } from './Workspace';

interface Question { id: number; type: string; title: string; answers: { id: number; text: string }[]; matches?: string[] }
interface Quiz { id: number; title: string; description: string; duration_minutes: number | null; questions: Question[] }
interface Attempt { attempt_id: number; expires_at?: string; questions: Question[] }
type QuizAnswer = string | number | number[] | Record<number, string>;

function matchingAnswers(value: QuizAnswer | undefined): Record<number, string> {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

export function StudentEvaluations() {
  return <><WorkspaceHeading title="Évaluations" /><ClipboardCheck className="text-primary mb-5" size={30} /><h2 className="text-xl mb-4">Vos évaluations, au fil des leçons.</h2><p className="text-sm text-muted-foreground leading-7 max-w-xl">Les questionnaires sont associés aux leçons de vos formations. Leur disponibilité et leurs résultats sont confirmés par l’académie.</p><Button asChild className="mt-6"><Link to="/espace-etudiant/formations">Retrouver mes formations <ArrowRight /></Link></Button></>;
}
export function QuizPage() {
  const { id } = useParams(); const [attempt, setAttempt] = useState<Attempt | null>(null); const [answers, setAnswers] = useState<Record<number, QuizAnswer>>({});
  const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const query = useQuery({ queryKey: ['quiz', id], queryFn: () => api.request<Quiz>(`/quizzes/${id}`), retry: false });
  async function start() { setBusy(true); setError(''); try { const response = await api.request<Attempt>(`/quizzes/${id}/start`, { method: 'POST', body: '{}' }); setAttempt(response.data); } catch (err) { setError(err instanceof Error ? err.message : 'Évaluation indisponible.'); } finally { setBusy(false); } }
  async function submit() { if (!attempt) return; setBusy(true); setError(''); try { const response = await api.request<Record<string, unknown>>(`/quizzes/${id}/submit`, { method: 'POST', body: JSON.stringify({ attempt_id: attempt.attempt_id, answers: Object.entries(answers).map(([question_id, answer]) => ({ question_id: Number(question_id), answer })) }) }); setResult(response.data); } catch (err) { setError(err instanceof Error ? err.message : 'Envoi impossible.'); } finally { setBusy(false); } }
  const invalidMatching = attempt?.questions.some(q => q.type === 'matching' && (!q.matches?.length || q.matches.length < q.answers.length));
  return <>
    <WorkspaceHeading title={query.data?.data.title || 'Évaluation'} />
    <Button asChild variant="link" className="px-0 mb-6"><Link to="/espace-etudiant/formations">Mes formations <ArrowRight /></Link></Button>
    {query.data ? <div className="max-w-3xl">
      <p className="text-sm text-muted-foreground whitespace-pre-line leading-7">{query.data.data.description?.replace(/<[^>]*>/g, '')}</p>
      {query.data.data.duration_minutes && <p className="text-sm mt-4">Durée : {query.data.data.duration_minutes} minutes</p>}
      {result ? <div role="status" className="border-y border-border py-7 mt-6">
        <Check className="text-primary mb-4" /><h2 className="text-xl">Réponses enregistrées</h2>
        {['score', 'percentage', 'status', 'passed'].map(key => result[key] != null && <p className="text-sm mt-3" key={key}>{({ score: 'Note', percentage: 'Pourcentage', status: 'Statut', passed: 'Réussite' } as Record<string, string>)[key]} : {String(result[key])}</p>)}
      </div> : attempt ? <form className="space-y-7 mt-8" onSubmit={e => { e.preventDefault(); void submit(); }}>
        {attempt.expires_at && <p className="text-sm text-primary">Fin de la tentative : {attempt.expires_at}</p>}
        {invalidMatching && <p role="alert" className="text-sm text-destructive">Les options d’association sont incomplètes. Contactez l’académie avant de soumettre vos réponses.</p>}
        {attempt.questions.map((q, index) => <fieldset key={q.id} className="border-t border-border pt-6">
          <legend className="font-semibold text-sm pr-4">{index + 1}. {q.title}</legend>
          {q.type === 'matching' ? <div className="space-y-4 mt-4">
            {q.answers.map(answer => <label key={answer.id} className="grid gap-2 text-sm sm:grid-cols-2 sm:items-center">
              <span>{answer.text}</span>
              <select
                className="academy-input"
                aria-label={`Association pour ${answer.text}`}
                required
                value={matchingAnswers(answers[q.id])[answer.id] || ''}
                onChange={e => setAnswers({ ...answers, [q.id]: { ...matchingAnswers(answers[q.id]), [answer.id]: e.target.value } })}
              >
                <option value="">Choisir une correspondance</option>
                {(q.matches || []).map((match, matchIndex) => <option key={`${match}-${matchIndex}`} value={match}>{match}</option>)}
              </select>
            </label>)}
          </div> : ['short_answer', 'complete', 'long_answer'].includes(q.type) ? <textarea className="academy-input mt-4" aria-label={q.title} value={String(answers[q.id] || '')} onChange={e => setAnswers({ ...answers, [q.id]: e.target.value })} required /> : <div className="space-y-3 mt-4">
            {q.answers.map(answer => {
              const singleChoice = ['single_choice', 'true_false'].includes(q.type);
              const checked = singleChoice
                ? answers[q.id] === answer.id
                : Array.isArray(answers[q.id]) && answers[q.id].includes(answer.id);
              return <label key={answer.id} className="flex items-start gap-3 text-sm">
                <input
                  className="mt-1 accent-primary"
                  type={singleChoice ? 'radio' : 'checkbox'}
                  name={singleChoice ? `question-${q.id}` : undefined}
                  checked={checked}
                  onChange={e => {
                    if (singleChoice) {
                      setAnswers({ ...answers, [q.id]: answer.id });
                    } else {
                      const previous = Array.isArray(answers[q.id]) ? answers[q.id] : [];
                      setAnswers({ ...answers, [q.id]: e.target.checked ? [...previous, answer.id] : previous.filter(value => value !== answer.id) });
                    }
                  }}
                />
                {answer.text}
              </label>;
            })}
          </div>}
        </fieldset>)}
        <Button disabled={busy || invalidMatching}>{busy ? 'Envoi…' : 'Envoyer mes réponses'} <ArrowRight /></Button>
      </form> : <Button className="mt-7" disabled={busy} onClick={start}>{busy ? 'Ouverture…' : 'Commencer l’évaluation'} <ArrowRight /></Button>}
      {error && <p role="alert" className="text-destructive text-sm mt-5">{error}</p>}
    </div> : <DataState loading={query.isPending} error={query.error} retry={() => query.refetch()} />}
  </>;
}