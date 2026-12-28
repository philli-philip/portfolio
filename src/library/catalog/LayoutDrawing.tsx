export type LayoutName = "dialog" | "drawer" | "page" | "tabs";

const muted = "fill-gray-200 dark:fill-gray-700";
const surface = "fill-white dark:fill-gray-500";
const text = "fill-gray-300 dark:fill-gray-600";
const accent = "fill-neutral-800";

/** A simple drawing of a layout, for overviews. The name is given in text next to it. */
export default function LayoutDrawing({ layout }: { layout: LayoutName }) {
  return (
    <svg
      viewBox="0 0 160 100"
      aria-hidden
      className="block w-full bg-gray-100 dark:bg-gray-800"
    >
      {drawings[layout]}
    </svg>
  );
}

const list = [12, 28, 44, 60, 76].map((y) => (
  <rect key={y} x="10" y={y} width="140" height="10" rx="2" className={muted} />
));

const drawings: Record<LayoutName, JSX.Element> = {
  dialog: (
    <>
      {list}
      <rect x="48" y="22" width="64" height="56" rx="4" className={surface} />
      <Lines x={55} y={30} width={50} count={3} />
      <rect x="55" y="65" width="18" height="7" rx="2" className={accent} />
    </>
  ),
  drawer: (
    <>
      {list}
      <rect x="92" y="0" width="68" height="100" className={surface} />
      <Lines x={100} y={10} width={52} count={6} />
      <rect x="100" y="86" width="18" height="7" rx="2" className={accent} />
    </>
  ),
  page: (
    <>
      <rect width="160" height="24" className={surface} />
      <rect x="28" y="9" width="40" height="6" rx="2" className={text} />
      <rect x="114" y="8" width="18" height="7" rx="2" className={accent} />
      <rect x="28" y="32" width="104" height="30" rx="3" className={surface} />
      <Lines x={35} y={38} width={90} count={2} />
      <rect x="28" y="68" width="104" height="32" rx="3" className={surface} />
      <Lines x={35} y={74} width={90} count={2} />
    </>
  ),
  tabs: (
    <>
      <rect width="160" height="32" className={surface} />
      <rect x="10" y="8" width="40" height="6" rx="2" className={text} />
      <rect x="132" y="7" width="18" height="7" rx="2" className={accent} />
      {[10, 34, 58, 82].map((x) => (
        <rect
          key={x}
          x={x}
          y="22"
          width="18"
          height="4"
          rx="2"
          className={text}
        />
      ))}
      <rect x="10" y="30" width="18" height="2" className={accent} />
      <rect x="10" y="40" width="92" height="60" rx="3" className={surface} />
      <Lines x={17} y={47} width={78} count={4} />
      <rect x="108" y="40" width="42" height="27" rx="3" className={surface} />
      <Lines x={114} y={46} width={30} count={2} />
      <rect x="108" y="73" width="42" height="27" rx="3" className={surface} />
      <Lines x={114} y={79} width={30} count={2} />
    </>
  ),
};

function Lines({
  x,
  y,
  width,
  count,
}: {
  x: number;
  y: number;
  width: number;
  count: number;
}) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <rect
          key={index}
          x={x}
          y={y + index * 11}
          width={index % 2 ? width * 0.7 : width}
          height="5"
          rx="2"
          className={text}
        />
      ))}
    </>
  );
}
