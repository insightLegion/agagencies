import { useState } from 'react';
import type { Field } from '../content';

type Classes = { label: string; input: string; button: string; field?: string };

// shortcut: no backend, the form only shows the success state. Wire to Formspree or an API when one exists.
export default function LeadForm({ fields, submit, success, classes }: {
  fields: Field[];
  submit: string;
  success: { title: string; body: string; again: string };
  classes: Classes;
}) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="py-12 text-center">
        <h3 className="text-2xl font-semibold">{success.title}</h3>
        <p className="mt-3 max-w-md mx-auto opacity-70">{success.body}</p>
        <button type="button" onClick={() => setSent(false)} className={`${classes.button} mt-8 inline-flex`}>{success.again}</button>
      </div>
    );
  }

  return (
    <form className="grid gap-6 md:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      {fields.map((f) => {
        const common = { id: f.id, name: f.id, required: f.required, className: classes.input, placeholder: f.placeholder };
        return (
          <div key={f.id} className={`${classes.field ?? ''} ${f.full ? 'md:col-span-2' : ''}`}>
            <label htmlFor={f.id} className={classes.label}>{f.label}</label>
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
      })}
      <div className="md:col-span-2">
        <button type="submit" className={classes.button}>{submit}</button>
      </div>
    </form>
  );
}
