type Props = {
  heading: string;
  description?: string;
  /** Name of the object that is changed. */
  object?: string;
  /** On a page the heading is the main one, and larger. */
  isPage?: boolean;
};

export default function FormHeader({
  heading,
  description,
  object,
  isPage,
}: Props) {
  const Heading = isPage ? "h1" : "h2";

  return (
    <div className="flex flex-col gap-1 [overflow-wrap:anywhere]">
      <Heading
        className={`${
          isPage ? "text-2xl" : "text-lg"
        } font-semibold leading-snug`}
      >
        {heading}
      </Heading>
      {(object ?? description) && (
        <p className="text-sm text-tpl-text-muted">{object ?? description}</p>
      )}
    </div>
  );
}
