import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../../components/Footer";
import NavBar from "../../../../components/navBar";
import PreviewSection from "../../../../library/catalog/PreviewSection";
import { Guidance, Guide, List } from "../../../../library/catalog/Texts";
import {
  findPattern,
  type PatternExample,
  patterns,
} from "../../../../library/patterns";
import { templates } from "../../../../library/templates";

type Props = { params: { pattern: string } };

export function generateStaticParams() {
  return patterns.map(({ id }) => ({ pattern: id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const pattern = findPattern(params.pattern);
  return { title: pattern?.title, description: pattern?.summary };
}

/** Explains the pattern first, then shows it in several page templates. */
export default function PatternPage({ params }: Props) {
  const pattern = findPattern(params.pattern);
  if (!pattern) notFound();
  const { id, title, summary, guidance, introduction, examples, questions } =
    pattern;

  return (
    <>
      <NavBar />
      <main className="mx-auto min-h-screen max-w-[1328px] px-4 pt-28 text-gray-700 md:px-6 dark:text-gray-300">
        <p className="pb-2 text-sm text-gray-600 dark:text-gray-400">
          <Link
            href="/library#patterns"
            className="underline-offset-4 hover:underline"
          >
            Patterns
          </Link>
        </p>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
          {title}
        </h1>
        <p className="max-w-[60ch] pt-2">{summary}</p>

        <div className="grid max-w-[65rem] gap-x-12 gap-y-6 pt-8 md:grid-cols-2">
          <Guidance title="Use it when">
            <List items={guidance.useWhen} />
          </Guidance>
          <Guidance title="Avoid it when">
            <List items={guidance.avoidWhen} />
          </Guidance>
        </div>

        <Guide sections={introduction} />

        <h2 className="pt-6 text-2xl font-bold text-gray-800 dark:text-gray-200">
          In the page templates
        </h2>
        <p className="max-w-[60ch] pt-2">
          Each example adapts one template to the pattern, and says what is
          different.
        </p>
        {examples.map((example) => (
          <Example key={example.id} pattern={id} example={example} />
        ))}

        <Guide sections={questions} />
      </main>
      <Footer className="max-w-[1328px] px-4 md:px-6" />
    </>
  );
}

function Example({
  pattern,
  example,
}: {
  pattern: string;
  example: PatternExample;
}) {
  const { id, template, title, summary, changes } = example;
  const base = templates.find(
    ({ type, variant }) => `${type}/${variant}` === template
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-14 py-10"
    >
      <PreviewSection
        id={id}
        title={title}
        summary={summary}
        src={`/library-preview/${pattern}/${id}`}
        isSubsection
      />
      <div className="grid gap-x-12 gap-y-6 pt-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <Guidance title="What is different">
            <List items={changes} />
          </Guidance>
        </div>
        {base && (
          <Guidance title="Based on">
            <Link
              href={`/library/${base.type}#${base.variant}`}
              className="font-medium text-orange-700 underline-offset-4 hover:underline dark:text-orange-400"
            >
              {base.title}
            </Link>
          </Guidance>
        )}
      </div>
    </section>
  );
}
