import { type Template, templates, templateTypes } from "../templates";
import { type GuideSection, guides } from "../templates/guides";

const source =
  "https://github.com/philli-philip/portfolio/tree/master/src/library";

/** Everything the library says about its templates, in one file for LLMs. */
export function libraryMarkdown() {
  return join([
    "# Page templates",
    "Digital products need the same few pages again and again. Each type comes in several variants, with guidance on when to use which.",
    "## How to use this file",
    list([
      "Start with what people want to do, then choose a type and one of its variants. Refer to a variant by its ID, such as `details/drawer`.",
      "Read the questions at the end of the type as well. They cover what a preview cannot show, such as focus, loading, errors, URLs and small screens.",
      "The previews are examples without interaction. They need a browser that runs JavaScript, otherwise they are empty. Add `?content=max` to see one with very long content, and `?areas=on` to see the names of its areas.",
      `The layouts and blocks are React components with Tailwind: ${source}`,
    ]),
    "## All variants",
    list(templates.map((item) => `\`${id(item)}\`: ${item.summary}`)),
    ...Object.entries(templateTypes).flatMap(([type, { title, summary }]) => [
      `## ${title}`,
      summary,
      ...templates.filter((item) => item.type === type).map(variantMarkdown),
      ...(guides[type] ?? []).map(guideMarkdown),
    ]),
  ]);
}

/** Points to the library, see https://llmstxt.org */
export function llmsTxt() {
  return join([
    "# Philip Mattha",
    "> Portfolio with a library of page templates for digital products, and guidance on when to use which.",
    "## Page templates",
    list([
      "[All templates in one file](/library.md): Read this before designing or building the pages of an app. It has all variants, when to use or avoid each, and how they behave.",
      ...Object.entries(templateTypes).map(
        ([type, { title, shortSummary }]) =>
          `[${title}](/library/${type}): ${shortSummary}`
      ),
    ]),
  ]);
}

function variantMarkdown(template: Template) {
  const { type, variant, title, summary, guidance } = template;

  return join([
    `### ${title} (\`${id(template)}\`)`,
    summary,
    `Preview: [${title}](/library-preview/${type}/${variant})`,
    "**Use it when**",
    list(guidance.useWhen),
    "**Avoid it when**",
    list(guidance.avoidWhen),
    guidance.smaller && `**When to go smaller:** ${guidance.smaller}`,
    guidance.larger && `**When to go larger:** ${guidance.larger}`,
  ]);
}

function guideMarkdown({ title, blocks }: GuideSection) {
  return join([
    `### ${title}`,
    ...blocks.map((block) => (typeof block === "string" ? block : list(block))),
  ]);
}

function id({ type, variant }: Template) {
  return `${type}/${variant}`;
}

function list(items: string[]) {
  return items.map((item) => `- ${item}`).join("\n");
}

function join(blocks: (string | undefined)[]) {
  return blocks.filter(Boolean).join("\n\n");
}
