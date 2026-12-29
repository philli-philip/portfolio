import { type ReactNode, Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../components/Footer";
import NavBar from "../../../components/navBar";
import Preview from "../../../library/catalog/Preview";
import { PreviewWidthProvider } from "../../../library/catalog/PreviewWidth";
import WidthSwitch from "../../../library/catalog/WidthSwitch";
import {
  type Template,
  templates,
  templateTypes,
} from "../../../library/templates";
import { type GuideSection, guides } from "../../../library/templates/guides";

type Props = { params: { type: string } };

export function generateStaticParams() {
  return Object.keys(templateTypes).map((type) => ({ type }));
}

export function generateMetadata({ params }: Props): Metadata {
  const type = templateTypes[params.type];
  return { title: type?.title, description: type?.summary };
}

/** All variants of one type below each other. */
export default function TemplateTypePage({ params }: Props) {
  const type = templateTypes[params.type];
  if (!type) notFound();
  const variants = templates.filter((item) => item.type === params.type);

  return (
    <>
      <NavBar />
      <main className="mx-auto min-h-screen max-w-[1328px] px-4 pt-28 text-gray-700 md:px-6 dark:text-gray-300">
        <p className="pb-2 text-sm text-gray-600 dark:text-gray-400">
          <Link href="/library" className="underline-offset-4 hover:underline">
            Page templates
          </Link>
        </p>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
          {type.title}
        </h1>
        <p className="max-w-[60ch] pb-6 pt-2">{type.summary}</p>

        {variants.map((template) => (
          <Variant key={template.variant} template={template} />
        ))}

        <Guide sections={guides[params.type] ?? []} />
      </main>
      <Footer className="max-w-[1328px] px-4 md:px-6" />
    </>
  );
}

function Variant({ template }: { template: Template }) {
  const { type, variant, title, summary, guidance } = template;

  return (
    <section
      id={variant}
      aria-labelledby={`${variant}-title`}
      className="scroll-mt-14 py-10"
    >
      <PreviewWidthProvider>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 pb-4 md:flex-nowrap">
          <div>
            <h2
              id={`${variant}-title`}
              className="text-xl font-semibold text-gray-800 dark:text-gray-200"
            >
              {title}
            </h2>
            <p className="max-w-[70ch] pt-1">{summary}</p>
          </div>
          <WidthSwitch title={title} />
        </div>
        <Suspense fallback={<div className="h-[720px]" />}>
          <Preview src={`/library-preview/${type}/${variant}`} title={title} />
        </Suspense>
      </PreviewWidthProvider>

      <div className="grid gap-x-12 gap-y-6 pt-6 md:grid-cols-3">
        <Guidance title="Use it when">
          <List items={guidance.useWhen} />
        </Guidance>
        <Guidance title="Avoid it when">
          <List items={guidance.avoidWhen} />
        </Guidance>
        <div className="flex flex-col gap-6">
          {guidance.smaller && (
            <Guidance title="When to go smaller">
              <p>{guidance.smaller}</p>
            </Guidance>
          )}
          {guidance.larger && (
            <Guidance title="When to go larger">
              <p>{guidance.larger}</p>
            </Guidance>
          )}
        </div>
      </div>
    </section>
  );
}

/** Free text about the questions behind the choice, in lines that are easy to read. */
function Guide({ sections }: { sections: GuideSection[] }) {
  return (
    <div className="flex max-w-[65ch] flex-col gap-10 py-10 leading-relaxed">
      {sections.map(({ title, blocks }) => (
        <section key={title} className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {title}
          </h2>
          {blocks.map((block, index) =>
            typeof block === "string" ? (
              <p key={index}>{block}</p>
            ) : (
              <List key={index} items={block} />
            )
          )}
        </section>
      ))}
    </div>
  );
}

function Guidance({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="pb-1.5 font-semibold text-gray-800 dark:text-gray-200">
        {title}
      </h3>
      {children}
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
