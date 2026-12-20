import { useRef, useState } from 'react';
import type { Field } from '../content';
import { usePrefill } from './quote';

export type Classes = { label: string; input: string; button: string; field?: string };
export type Success = { title: string; body: string; again: string };

export function FieldControl({ f, classes }: { f: Field; classes: Classes; key?: string }) {
  const common = { id: f.id, name: f.id, required: f.required, className: classes.input, placeholder: f.placeholder };
  return (
    <div className={`${classes.field ?? ''} ${f.full ? 'md:col-span-2' : ''}`}>
      <label htmlFor={f.id} className={classes.label}>{f.label}{f.required ? '' : ' (optional)'}</label>
      {f.type === 'textarea' ? (
        <textarea {...common} rows={4} />
      ) : f.type === 'select' ? (
        <select {...common} defaultValue="">
          <option value="" disabled>Select category</option>
          {f.options!.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input {...common} type={f.type} />
      )}
    </div>
  );
}

export function SuccessMessage({ success, classes, onAgain }: { success: Success; classes: Classes; onAgain: () => void }) {
  return (
    <div className="py-12 text-center" role="status">
      <h3 className="font-head text-heading font-extrabold uppercase">{success.title}</h3>
      <p className="mt-3 max-w-md mx-auto opacity-70">{success.body}</p>
      <button type="button" onClick={onAgain} className={`${classes.button} mt-8 inline-flex`}>{success.again}</button>
    </div>
  );
}

// shortcut: no backend, the form only shows the success state. Wire to Formspree or an API when one exists.
export default function LeadForm({ fields, submit, success, classes }: { fields: Field[]; submit: string; success: Success; classes: Classes }) {
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLFormElement>(null);
  usePrefill(ref);

  if (sent) return <SuccessMessage success={success} classes={classes} onAgain={() => setSent(false)} />;

  return (
    <form ref={ref} className="grid gap-6 md:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      {fields.map((f) => <FieldControl key={f.id} f={f} classes={classes} />)}
      <div className="md:col-span-2">
        <button type="submit" className={classes.button}>{submit}</button>
      </div>
    </form>
  );
}
