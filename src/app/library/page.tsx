import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import NavBar from "../../components/navBar";
import LayoutDrawing from "../../library/catalog/LayoutDrawing";
import { findTemplate, templateTypes } from "../../library/templates";

export const metadata: Metadata = {
  title: "Page templates",
  description:
    "Templates for the pages digital products need again and again, each in several variants.",
};

/** One card per type. Its variants and texts are on the page of the type. */
export default function LibraryPage() {
  return (
    <>
      <NavBar />
      <main className="mx-auto min-h-screen max-w-[1328px] px-4 pb-14 pt-28 text-gray-700 md:px-6 dark:text-gray-300">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
          Page templates
        </h1>
        <p className="max-w-[60ch] pt-2">
          Digital products need the same few pages again and again. Each type
          comes in several variants, with guidance on when to use which.
        </p>

        <ul className="grid gap-x-6 gap-y-10 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(templateTypes).map(
            ([type, { title, shortSummary, drawnVariant }]) => {
              const template = findTemplate(type, drawnVariant);
              return (
                <li key={type}>
                  <Link href={`/library/${type}`} className="group block">
                    {template && (
                      <div className="overflow-hidden rounded-lg border border-gray-300 group-hover:border-orange-500 dark:border-gray-600 dark:group-hover:border-orange-400">
                        <LayoutDrawing layout={template.layout} />
                      </div>
                    )}
                    <h2 className="pt-4 text-xl font-semibold text-gray-800 group-hover:text-orange-700 dark:text-gray-200 dark:group-hover:text-orange-400">
                      {title}
                    </h2>
                    <p className="pt-1">{shortSummary}</p>
                  </Link>
                </li>
              );
            }
          )}
        </ul>
      </main>
      <Footer className="max-w-[1328px] px-4 md:px-6" />
    </>
  );
}
