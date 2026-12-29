import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../../components/Footer";
import NavBar from "../../../components/navBar";
import PreviewSection from "../../../library/catalog/PreviewSection";
import { Guidance, Guide, List } from "../../../library/catalog/Texts";
import {
  type Template,
  templates,
  templateTypes,
} from "../../../library/templates";
import { guides } from "../../../library/templates/guides";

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
          <Link
            href="/library#templates"
            className="underline-offset-4 hover:underline"
          >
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
      <PreviewSection
        id={variant}
        title={title}
        summary={summary}
        src={`/library-preview/${type}/${variant}`}
      />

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
