import { type ReactNode, Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../components/Footer";
import NavBar from "../../../components/navBar";
import Preview from "../../../library/catalog/Preview";
import PreviewToolbar from "../../../library/catalog/PreviewToolbar";
import { PreviewWidthProvider } from "../../../library/catalog/PreviewWidth";
import {
  type Template,
  templates,
  templateTypes,
} from "../../../library/templates";

type Props = { params: { type: string } };

export function generateStaticParams() {
  return Object.keys(templateTypes).map((type) => ({ type }));
}

export function generateMetadata({ params }: Props): Metadata {
  const type = templateTypes[params.type];
  return { title: type?.title, description: type?.summary };
}

/** All variants of one type below each other, with shared preview controls. */
export default function TemplateTypePage({ params }: Props) {
  const type = templateTypes[params.type];
  if (!type) notFound();
  const variants = templates.filter((item) => item.type === params.type);

  return (
    <>
      {/* The transform keeps the fixed navigation at the top of the page, so it
          does not cover the toolbar while scrolling. */}
      <div className="relative z-30 [transform:translateZ(0)]">
        <NavBar />
      </div>
      <main className="mx-auto min-h-screen max-w-[1368px] px-4 pt-28 text-gray-700 md:px-6 dark:text-gray-300">
        <p className="pb-2 text-sm text-gray-600 dark:text-gray-400">
          <Link href="/library" className="underline-offset-4 hover:underline">
            Page templates
          </Link>
        </p>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
          {type.title}
        </h1>
        <p className="max-w-[60ch] pb-6 pt-2">{type.summary}</p>

        <PreviewWidthProvider>
          <div className="z-20 -mx-4 border-b border-gray-200 bg-white/95 px-4 md:sticky md:top-0 md:-mx-6 md:px-6 dark:border-gray-700 dark:bg-slate-900/95">
            <Suspense fallback={<div className="h-14" />}>
              <PreviewToolbar
                links={variants.map(({ variant, variantTitle }) => ({
                  id: variant,
                  label: variantTitle,
                }))}
              />
            </Suspense>
          </div>
          {variants.map((template) => (
            <Variant key={template.variant} template={template} />
          ))}
        </PreviewWidthProvider>

        <Comparison variants={variants} />
      </main>
      <Footer className="max-w-[1300px] px-4" />
    </>
  );
}

function Variant({ template }: { template: Template }) {
  const { type, variant, title, summary, guidance } = template;

  return (
    <section
      id={variant}
      aria-labelledby={`${variant}-title`}
      className="scroll-mt-4 pb-10 pt-10 md:scroll-mt-14"
    >
      <h2
        id={`${variant}-title`}
        className="text-xl font-semibold text-gray-800 dark:text-gray-200"
      >
        {title}
      </h2>
      <p className="max-w-[70ch] pb-4 pt-1">{summary}</p>

      <Suspense fallback={<div className="h-[720px]" />}>
        <Preview src={`/library-preview/${type}/${variant}`} title={title} />
      </Suspense>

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

function Comparison({ variants }: { variants: Template[] }) {
  const labels = [
    ...new Set(variants.flatMap(({ facts }) => facts.map((f) => f.label))),
  ];
  const cell = "border-b border-gray-200 py-2.5 pr-6 dark:border-gray-700";

  return (
    <section aria-labelledby="comparison-title" className="py-10">
      <h2
        id="comparison-title"
        className="pb-2 text-xl font-semibold text-gray-800 dark:text-gray-200"
      >
        Comparison
      </h2>
      <div
        role="region"
        aria-labelledby="comparison-title"
        tabIndex={0}
        className="overflow-x-auto"
      >
        <table className="w-full min-w-[60rem] table-fixed text-left align-top text-sm">
          <thead>
            <tr>
              <td className={`${cell} w-40`} />
              {variants.map(({ variant, variantTitle }) => (
                <th key={variant} scope="col" className={cell}>
                  {variantTitle}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {labels.map((label) => (
              <tr key={label} className="align-top">
                <th
                  scope="row"
                  className={`${cell} font-normal text-gray-600 dark:text-gray-400`}
                >
                  {label}
                </th>
                {variants.map(({ variant, facts }) => (
                  <td key={variant} className={cell}>
                    {facts.find((f) => f.label === label)?.value ?? "–"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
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
