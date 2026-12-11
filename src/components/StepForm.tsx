import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { Field } from '../content';
import { FieldControl, SuccessMessage, type Classes, type Success } from './LeadForm';
import { usePrefill } from './quote';

// The same fields as LeadForm, split into short steps. Each step is validated before the next one opens.
// shortcut: no backend, the form only shows the success state. Wire to Formspree or an API when one exists.
export default function StepForm({ fields, steps, submit, success, classes, track = 'bg-current/15', bar = 'bg-current' }: {
  fields: Field[];
  steps: { title: string; ids: string[] }[];
  submit: string;
  success: Success;
  classes: Classes & { back?: string; stepLabel?: string };
  track?: string;
  bar?: string;
}) {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLFormElement>(null);
  usePrefill(ref);
  const last = step === steps.length - 1;

  const stepIsValid = () => {
    const set = ref.current!.querySelector(`[data-step="${step}"]`)!;
    const bad = [...set.querySelectorAll<HTMLInputElement>('input,select,textarea')].find((el) => !el.checkValidity());
    bad?.reportValidity();
    return !bad;
  };

  if (sent) return <SuccessMessage success={success} classes={classes} onAgain={() => { setSent(false); setStep(0); }} />;

  return (
    <form
      ref={ref}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!stepIsValid()) return;
        if (last) setSent(true);
        else setStep(step + 1);
      }}
    >
      <ol className={`flex gap-6 text-sm ${classes.stepLabel ?? ''}`}>
        {steps.map((s, i) => (
          <li key={s.title} aria-current={i === step ? 'step' : undefined} className={i === step ? 'font-semibold' : 'opacity-50'}>
            Step {i + 1} of {steps.length}: {s.title}
          </li>
        ))}
      </ol>
      <div className={`mt-3 h-1 w-full ${track}`}>
        <motion.div className={`h-full ${bar}`} animate={{ width: `${((step + 1) / steps.length) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
      </div>

      {steps.map((s, i) => (
        <motion.fieldset
          key={s.title}
          data-step={i}
          hidden={i !== step}
          initial={false}
          animate={i === step ? { opacity: 1, x: 0 } : { opacity: 0, x: i > step ? 24 : -24 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="mt-8 grid gap-6 md:grid-cols-2"
        >
          <legend className="sr-only">{s.title}</legend>
          {s.ids.map((id) => <FieldControl key={id} f={fields.find((f) => f.id === id)!} classes={classes} />)}
        </motion.fieldset>
      ))}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" className={classes.button}>{last ? submit : `Continue to ${steps[step + 1].title.toLowerCase()}`}</button>
        {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className={classes.back ?? 'underline underline-offset-4 text-sm'}>Back</button>}
      </div>
    </form>
  );
}
