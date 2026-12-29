import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import NavBar from "../../components/navBar";
import LayoutDrawing, {
  type LayoutName,
} from "../../library/catalog/LayoutDrawing";
import Layers from "../../library/catalog/Layers";
import Prompt from "../../library/catalog/Prompt";
import { Guidance, List } from "../../library/catalog/Texts";
import { patterns } from "../../library/patterns";
import { findTemplate, templateTypes } from "../../library/templates";

export const metadata: Metadata = {
  title: "Page templates and patterns",
  description:
    "Page templates and patterns for business apps, with guidance on which one fits. Made to be used with AI tools.",
};

/** Says what the library is and how to use it, then has one card per type and pattern. */
export default function LibraryPage() {
  return (
    <>
      <NavBar />
      <main className="mx-auto min-h-screen max-w-[1328px] px-4 pb-14 text-gray-700 md:px-6 dark:text-gray-300">
        <section className="pb-20 pt-32 md:pb-28 md:pt-48">
          <h1 className="max-w-[18ch] text-4xl font-bold tracking-tight text-gray-800 lg:text-5xl xl:text-6xl xl:leading-[1.1] dark:text-gray-200">
            Start with a page, not with an empty canvas
          </h1>
          <p className="max-w-[55ch] pt-6 text-lg">
            Page templates and patterns for business apps, with guidance on
            which one fits. Give them to your AI tool, and your app starts with
            a clear structure, even without a designer in the team.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
            <a
              href="#use"
              className="flex min-h-[2.75rem] items-center rounded-md bg-gray-800 px-5 font-medium text-white hover:bg-gray-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-white"
            >
              Use it with AI
            </a>
            <a
              href="#templates"
              className="flex min-h-[2.75rem] items-center font-medium text-orange-700 underline-offset-4 hover:underline dark:text-orange-400"
            >
              See the templates
            </a>
          </div>
        </section>

        <Section
          id="use"
          title="Use it with AI"
          summary="An AI tool can build a page in minutes. The library helps it to choose the right one, and to explain the choice, so you can judge it yourself."
        >
          <div className="grid gap-x-16 gap-y-10 pt-10 lg:grid-cols-[2fr_3fr]">
            <ol className="flex flex-col gap-8">
              {steps.map(({ title, description }, index) => (
                <li key={title} className="flex gap-4">
                  <span
                    aria-hidden
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-400 text-sm font-semibold text-gray-800 dark:border-gray-500 dark:text-gray-200"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className={subheading}>{title}</h3>
                    <p className="pt-1">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="min-w-0">
              <Prompt />
              <p className="pt-3 text-sm">
                If your tool cannot open links, download the file and attach it.
              </p>
            </div>
          </div>
        </Section>

        <Section
          id="layers"
          title="What it covers, and what you bring"
          summary="A product is made of layers, and each one builds on the one below. The library covers the upper two: which pages you need, and what belongs on them. How they look comes from your design system, or from a ready-made one such as shadcn/ui."
        >
          <Layers />
          <div className="grid gap-x-12 gap-y-8 pt-12 md:grid-cols-2">
            <Guidance title="It helps when">
              <List
                items={[
                  "You build a tool to manage things, such as customers, orders or payments.",
                  "Nobody in the team designs pages every day.",
                  "You want to agree on the pages before somebody builds them.",
                ]}
              />
            </Guidance>
            <Guidance title="It is not made for">
              <List
                items={[
                  "Marketing sites, shops, or pages that people mainly read.",
                  "Finished code. The previews are examples without interaction.",
                  "Replacing a test. Only the people who use your app can tell you if it works for them.",
                ]}
              />
            </Guidance>
          </div>
        </Section>

        <Section
          id="templates"
          title="Page templates"
          summary="Digital products need the same few pages again and again. Each type comes in several variants, with guidance on when to use which."
        >
          <Cards>
            {Object.entries(templateTypes).map(
              ([type, { title, shortSummary, drawnVariant }]) => (
                <Card
                  key={type}
                  href={`/library/${type}`}
                  layout={findTemplate(type, drawnVariant)?.layout}
                  title={title}
                  summary={shortSummary}
                />
              )
            )}
          </Cards>
        </Section>

        <Section
          id="patterns"
          title="Patterns"
          summary="Some rules affect many pages at once. A pattern explains the rule, and shows what it changes in the page templates."
        >
          <Cards>
            {patterns.map(({ id, layout, title, shortSummary }) => (
              <Card
                key={id}
                href={`/library/patterns/${id}`}
                layout={layout}
                title={title}
                summary={shortSummary}
              />
            ))}
          </Cards>
        </Section>
      </main>
      <Footer className="max-w-[1328px] px-4 md:px-6" />
    </>
  );
}

const steps = [
  {
    title: "Copy the prompt",
    description:
      "Paste it into your AI tool, and replace the words in brackets with your own.",
  },
  {
    title: "Make a plan",
    description:
      "Ask me detailed questions about the users, their needs and expectations or use any product-design skills. After you have the information architecture choose page templates and patterns as needed",
  },
  {
    title: "Kick start",
    description:
      "Let people who will work with it do a real task, and tell the tool what was difficult.",
  },
];

const subheading = "text-xl font-semibold text-gray-800 dark:text-gray-200";

function Section({
  id,
  title,
  summary,
  children,
}: {
  id: string;
  title: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-10 py-14"
    >
      <h2
        id={`${id}-title`}
        className="text-3xl font-bold text-gray-800 dark:text-gray-200"
      >
        {title}
      </h2>
      <p className="max-w-[60ch] pt-2">{summary}</p>
      {children}
    </section>
  );
}

function Cards({ children }: { children: ReactNode }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </ul>
  );
}

function Card({
  href,
  layout,
  title,
  summary,
}: {
  href: string;
  layout?: LayoutName;
  title: string;
  summary: string;
}) {
  return (
    <li>
      <Link href={href} className="group block">
        {layout && (
          <div className="overflow-hidden rounded-lg border border-gray-300 group-hover:border-orange-500 dark:border-gray-600 dark:group-hover:border-orange-400">
            <LayoutDrawing layout={layout} />
          </div>
        )}
        <h3 className="pt-4 text-xl font-semibold text-gray-800 group-hover:text-orange-700 dark:text-gray-200 dark:group-hover:text-orange-400">
          {title}
        </h3>
        <p className="pt-1">{summary}</p>
      </Link>
    </li>
  );
}
