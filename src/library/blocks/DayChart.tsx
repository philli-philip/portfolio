import type { DayValue } from "../data/start";
import { count } from "./format";

const format = (options: Intl.DateTimeFormatOptions) => {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    ...options,
    timeZone: "UTC",
  });
  return (date: string) => formatter.format(new Date(date));
};
const long = format({ weekday: "short", day: "numeric", month: "short" });
const weekday = format({ weekday: "narrow" });
const day = format({ day: "numeric" });

/** One bar per day. The last day is today, which is not over yet. */
export default function DayChart({
  title,
  days,
}: {
  title: string;
  days: DayValue[];
}) {
  const highest = Math.max(...days.map(({ value }) => value));
  const last = days.length - 1;

  return (
    <section className="relative rounded-lg border border-tpl-border bg-tpl-surface px-4 py-5 text-sm sm:px-6">
      <h2 className="text-base font-semibold">{title}</h2>
      <p className="text-tpl-text-muted">
        Per day, last {days.length} days. {count.format(days[last]?.value ?? 0)}{" "}
        so far today.
      </p>

      <div aria-hidden className="flex gap-1 pt-5 sm:gap-2">
        {days.map(({ date, value }, index) => (
          <div
            key={date}
            title={`${long(date)}: ${count.format(value)}`}
            className="min-w-0 flex-1 text-center text-xs text-tpl-text-muted"
          >
            <div className="flex h-32 flex-col items-center justify-end border-b border-tpl-border">
              {/* Only the highest value, the rest is on hover. */}
              {value === highest && (
                <span className="whitespace-nowrap pb-1 text-tpl-text">
                  {count.format(value)}
                </span>
              )}
              <div
                className={`w-full max-w-[1.5rem] rounded-t ${
                  index === last
                    ? "border border-b-0 border-tpl-text-muted bg-tpl-muted"
                    : "bg-tpl-text-muted"
                }`}
                style={{ height: `${(value / highest) * 80}%` }}
              />
            </div>
            <p className="pt-1.5">{weekday(date)}</p>
            <p>{day(date)}</p>
          </div>
        ))}
      </div>

      {/* A table ignores the size of `sr-only`, so it needs an element around it. */}
      <div className="sr-only">
        <table>
          <caption>{title}</caption>
          <tbody>
            {days.map(({ date, value }) => (
              <tr key={date}>
                <th scope="row">{long(date)}</th>
                <td>{count.format(value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
