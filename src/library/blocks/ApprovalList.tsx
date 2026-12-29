import { Check, Clock, Send } from "lucide-react";
import type { ApprovalStep } from "../data/approvals";

const icons = { requested: Send, approved: Check, waiting: Clock };
const labels = {
  requested: "Requested",
  approved: "Approved",
  waiting: "Waiting",
};

/** Everybody involved in a request, starting with the person who asks. */
export default function ApprovalList({ steps }: { steps: ApprovalStep[] }) {
  return (
    <ol className="flex flex-col gap-3 py-3 text-sm">
      {steps.map(({ state, person, time }) => {
        const Icon = icons[state];
        return (
          <li key={person} className="flex gap-3">
            <Icon
              size={18}
              aria-hidden
              className={`mt-px shrink-0 ${
                state === "waiting" ? "text-tpl-text-muted" : ""
              }`}
            />
            <div className="min-w-0 [overflow-wrap:anywhere]">
              <p className="font-medium">{person}</p>
              <p className="text-tpl-text-muted">
                {labels[state]}
                {time && ` · ${time}`}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
