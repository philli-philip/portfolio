import { Check } from "lucide-react";

type Props = {
  steps: string[];
  /** Counted from 1. */
  current: number;
};

/** All steps from `lg` upwards, otherwise only the progress. */
export default function StepList({ steps, current }: Props) {
  return (
    <>
      <div className="lg:hidden">
        <p className="pb-2 text-sm font-medium">
          Step {current} of {steps.length}
        </p>
        <div aria-hidden className="flex gap-1">
          {steps.map((step, index) => (
            <div
              key={step}
              className={`h-1 grow rounded-full ${
                index < current ? "bg-tpl-accent" : "bg-tpl-border"
              }`}
            />
          ))}
        </div>
      </div>

      <ol className="hidden flex-col gap-4 pt-5 text-sm lg:flex">
        {steps.map((step, index) => {
          const number = index + 1;
          const isDone = number < current;
          const isCurrent = number === current;

          return (
            <li
              key={step}
              aria-current={isCurrent ? "step" : undefined}
              className={`flex items-center gap-3 ${
                isCurrent ? "font-semibold" : "text-tpl-text-muted"
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${
                  isCurrent
                    ? "border-tpl-accent bg-tpl-accent text-tpl-on-accent"
                    : "border-tpl-text-muted"
                }`}
              >
                {isDone ? <Check size={14} aria-label="Done" /> : number}
              </span>
              {step}
            </li>
          );
        })}
      </ol>
    </>
  );
}
