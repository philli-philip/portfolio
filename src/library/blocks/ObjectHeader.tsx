import StatusLabel from "./StatusLabel";

type Props = {
  title: string;
  status?: string;
  /** On a page the title is the main heading, and larger. */
  isPage?: boolean;
};

export default function ObjectHeader({ title, status, isPage }: Props) {
  const Heading = isPage ? "h1" : "h2";

  return (
    <div className="flex flex-row flex-wrap items-center gap-2">
      <Heading
        className={`max-w-full ${
          isPage ? "text-2xl" : "text-lg"
        } font-semibold leading-snug [overflow-wrap:anywhere]`}
      >
        {title}
      </Heading>
      {status && <StatusLabel status={status} />}
    </div>
  );
}
