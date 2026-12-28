import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import NavBar from "../../components/navBar";
import LayoutDrawing from "../../library/catalog/LayoutDrawing";
import { templates, templateTypes } from "../../library/templates";

export const metadata: Metadata = {
  title: "Page templates",
  description:
    "Templates for the pages digital products need again and again, each in several sizes.",
};

/** What decides on a size, apart from the amount of content. */
const questions = [
  {
    question: "Is it one quick question or action?",
    answer: "Dialog",
    reason: "People stay where they are and carry on afterwards.",
  },
  {
    question: "Do people go through several items in a list?",
    answer: "Drawer",
    reason: "The list stays in view, so nobody loses their place.",
  },
  {
    question: "Will people share it, or come back to it?",
    answer: "Page",
    reason: "It needs its own URL and room to work, even with little content.",
  },
  {
    question: "Does it connect to many other objects?",
    answer: "Page with tabs",
    reason: "Each linked list gets its own view, filters and URL.",
  },
];

const planned = [
  {
    title: "Process",
    summary:
      "Creating or changing something, from a quick action to a multi-step form.",
  },
];

export default function LibraryPage() {
  return (
    <>
      <NavBar />
      <main className="mx-auto min-h-screen max-w-[1368px] px-4 pt-28 text-gray-700 md:px-6 dark:text-gray-300">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
          Page templates
        </h1>
        <p className="max-w-[60ch] pt-2">
          Digital products need the same few pages again and again. Each type
          comes in several sizes, with guidance on when to use which.
        </p>

        {Object.entries(templateTypes).map(([type, { title, summary }]) => (
          <section key={type} aria-labelledby={type} className="pt-12">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 pb-5">
              <div>
                <h2
                  id={type}
                  className="text-xl font-semibold text-gray-800 dark:text-gray-200"
                >
                  {title}
                </h2>
                <p className="max-w-[70ch] pt-1">{summary}</p>
              </div>
              <Link
                href={`/library/${type}`}
                className="font-medium text-orange-700 underline-offset-4 hover:underline dark:text-orange-400"
              >
                Compare all {title.toLowerCase()}
              </Link>
            </div>
            <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {templates
                .filter((template) => template.type === type)
                .map(({ variant, layout, title, summary, facts }) => (
                  <li key={variant}>
                    <Link
                      href={`/library/${type}#${variant}`}
                      className="group"
                    >
                      <div className="overflow-hidden rounded-lg border border-gray-300 group-hover:border-orange-500 dark:border-gray-600 dark:group-hover:border-orange-400">
                        <LayoutDrawing layout={layout} />
                      </div>
                      <h3 className="pt-3 font-semibold text-gray-800 group-hover:text-orange-700 dark:text-gray-200 dark:group-hover:text-orange-400">
                        {title}
                      </h3>
                      <p className="pt-0.5 text-sm text-gray-600 dark:text-gray-400">
                        {facts.find(({ label }) => label === "Size")?.value}
                      </p>
                      <p className="pt-2 text-sm">{summary}</p>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="planned" className="pt-14">
          <h2
            id="planned"
            className="text-xl font-semibold text-gray-800 dark:text-gray-200"
          >
            Planned
          </h2>
          <ul className="pt-1">
            {planned.map(({ title, summary }) => (
              <li key={title}>
                <span className="font-medium">{title}:</span> {summary}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="which-size" className="py-14">
          <h2
            id="which-size"
            className="text-xl font-semibold text-gray-800 dark:text-gray-200"
          >
            Which size do I need?
          </h2>
          <p className="max-w-[70ch] pb-4 pt-1">
            Start with the amount of content, then check these questions. If
            several apply, choose the largest.
          </p>
          <dl className="divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-700 dark:border-gray-700">
            {questions.map(({ question, answer, reason }) => (
              <div
                key={question}
                className="grid gap-x-8 gap-y-0.5 py-3 md:grid-cols-[24rem_1fr]"
              >
                <dt>{question}</dt>
                <dd>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    {answer}.
                  </span>{" "}
                  {reason}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer className="max-w-[1300px] px-4" />
    </>
  );
}
