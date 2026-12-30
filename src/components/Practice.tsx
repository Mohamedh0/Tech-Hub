import { useEffect, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import type { Lesson } from '../lib/catalog';
type Props = {
  course: string;
  lesson: Pick<
    Lesson,
    | 'id'
    | 'practice'
    | 'example'
    | 'lineNotes'
    | 'trace'
    | 'question'
    | 'options'
    | 'why'
    | 'task'
    | 'answer'
    | 'starter'
    | 'tests'
    | 'hint'
  >;
  mode: 'example' | 'practice';
};
type Output = { output?: string; error?: string; results?: [string, boolean, string][] };
let loading: Promise<void> | undefined;
function load(src: string) {
  return new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(Error('Could not load the Python runner.'));
    document.head.appendChild(s);
  });
}
export default function Practice({ lesson: l, mode }: Props) {
  const [ready, setReady] = useState(false);
  const practice = mode === 'practice',
    initial = practice ? l.starter : l.example;
  const [code, setCode] = useState(initial),
    [busy, setBusy] = useState(false),
    [result, setResult] = useState<Output>(),
    [choice, choose] = useState<number>();
  const [numeric, setNumeric] = useState(''),
    [feedback, setFeedback] = useState('');
  const save = (val: string) => {
    setCode(val);
    setResult(undefined);
  };
  useEffect(() => {
    setReady(true);
  }, []);
  async function run() {
    setBusy(true);
    setResult(undefined);
    try {
      const win = window as any,
        base = document.body.dataset.base!;

      loading ??= Promise.all([
        load(base + 'runtime/data/python-checks.js'),
        load(base + 'runtime/js/python-runner.js'),
      ]).then(() => {});
      await loading;
      const res: Output = await win.PythonRunner.run(code, practice ? l.tests : '');
      setResult(res);
    } catch (e) {
      loading = undefined;
      setResult({ error: String(e) });
    } finally {
      setBusy(false);
    }
  }
  const order = l.options.map(
    (_, i) => (i + 1 + Number(l.id.match(/-(\d+)/)?.[1] || 0)) % l.options.length,
  );
  return (
    <>
      {practice && l.practice && (
        <form
          className="fold"
          onSubmit={(e) => {
            e.preventDefault();
            const num = numeric.trim().replace('−', '-');
            const correct =
              /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(num) &&
              Math.abs(Number(num) - l.practice!.result) < 1e-7;
            setFeedback(
              correct ? 'Correct. ' + l.practice!.solution : 'Try the calculation again.',
            );
          }}
        >
          <strong>Calculate by hand</strong>
          <p>{l.practice.prompt}</p>
          <input
            disabled={!ready}
            aria-label="Numerical answer"
            placeholder="Your answer"
            value={numeric}
            onChange={(e) => {
              setNumeric(e.target.value);
              setFeedback('');
            }}
          />
          <button disabled={!ready} className="secondary">
            Check answer
          </button>
          <button
            type="button"
            className="secondary"
            disabled={!ready}
            onClick={(e) => {
              setNumeric('');
              setFeedback('Solve it without the steps.');
              const el = e.currentTarget.form?.querySelector('details');
              if (el) el.open = false;
            }}
          >
            Try again
          </button>
          <p role="status">{feedback}</p>
          <details>
            <summary>Show the steps</summary>
            <p>{l.practice.solution}</p>
          </details>
          <small>
            Pass this calculation or the Python exercise, then complete the knowledge check.
          </small>
        </form>
      )}
      {practice && <p>{l.task}</p>}
      <div className="editor">
        <div className="row">
          <span>Python</span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => save(initial)}
              disabled={!ready || busy}
              aria-label="Restore original code"
            >
              <RotateCcw size={16} />
            </button>
            <button className="run" disabled={!ready || busy} onClick={run}>
              <Play size={14} fill="currentColor" />
              {busy ? 'Running…' : practice ? 'Run checks' : 'Run code'}
            </button>
          </div>
        </div>
        <textarea
          spellCheck={false}
          aria-label={practice ? 'Exercise code' : 'Example code'}
          readOnly={!ready || busy}
          rows={Math.min(18, Math.max(4, code.split('\n').length + 1))}
          value={code}
          onChange={(e) => save(e.target.value)}
        />
        <div className="results" aria-live="polite">
          {busy ? (
            'Starting Python in your browser…'
          ) : result ? (
            <>
              <pre>{result.error || result.output || 'Finished without output.'}</pre>
              {result.results?.map(([label, ok, why], i) => (
                <div key={i}>
                  {ok ? '✓' : '×'} {label} {why}
                </div>
              ))}
            </>
          ) : (
            'Output appears here when you run the code.'
          )}
        </div>
      </div>
      {!practice ? (
        <div className="walkthrough">
          <h3>Walk through the example</h3>
          {l.lineNotes?.map((s, i) => (
            <p key={i}>
              <code>{l.example.split('\n')[i]}</code>
              <br />
              {s}
            </p>
          ))}
          <p>{l.trace}</p>
        </div>
      ) : (
        <>
          <details className="fold">
            <summary>Hint</summary>
            <p>{l.hint}</p>
          </details>
          <details className="fold">
            <summary>Worked solution</summary>
            <pre>{l.answer}</pre>
          </details>
          <h3>Knowledge check</h3>
          <p>{l.question}</p>
          {order.map((i) => (
            <button
              disabled={!ready}
              key={i}
              className={'option ' + (choice === i ? (i === 0 ? 'right' : 'wrong') : '')}
              onClick={() => {
                choose(i);
              }}
            >
              {l.options[i]}
            </button>
          ))}
          <div role="status">
            {choice !== undefined && (
              <p>{choice === 0 ? 'Correct. ' + l.why : 'Try again. Review the example above.'}</p>
            )}
          </div>
        </>
      )}
    </>
  );
}
