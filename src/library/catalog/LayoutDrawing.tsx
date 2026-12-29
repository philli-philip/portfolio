import type { ReactNode } from "react";

export type LayoutName =
  | "dialog"
  | "drawer"
  | "page"
  | "tabs"
  | "form"
  | "steps"
  | "overview"
  | "overviewFilters"
  | "overviewTabs"
  | "overviewArea"
  | "searchSuggestions"
  | "searchCommand"
  | "searchRecords"
  | "searchResults"
  | "searchRecordResults"
  | "startChoice"
  | "startShortcuts"
  | "startOperations"
  | "startPersonal"
  | "approval";

const muted = "fill-gray-200 dark:fill-gray-700";
const surface = "fill-white dark:fill-gray-500";
const text = "fill-gray-300 dark:fill-gray-600";
const accent = "fill-neutral-800 dark:fill-white";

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

/** A page inside the app: only the sidebar, everything else is added per drawing. */
function App({
  hasBackArrow,
  children,
}: {
  hasBackArrow?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <rect width="36" height="100" className={surface} />
      {hasBackArrow && (
        <path
          d="M11.5 8 8 11.5l3.5 3.5M8 11.5h9"
          className="fill-none stroke-neutral-800 dark:stroke-white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      <Lines x={8} y={hasBackArrow ? 24 : 10} width={20} count={4} />
      {children}
    </>
  );
}

/** Title and main action of a page inside the app. */
const appHeader = (
  <>
    <rect x="46" y="9" width="40" height="6" rx="2" className={text} />
    <rect x="132" y="8" width="18" height="7" rx="2" className={accent} />
  </>
);

/** The first one is selected. */
const drawnTabs = (
  <>
    {[46, 70, 94].map((x) => (
      <rect
        key={x}
        x={x}
        y="25"
        width="18"
        height="4"
        rx="2"
        className={text}
      />
    ))}
    <rect x="46" y="32" width="18" height="2" className={accent} />
  </>
);

/** White box with lines, down to the bottom edge unless it has a height. */
function Box({
  x = 46,
  y,
  width = 104,
  height = 100 - y,
  lines,
}: {
  x?: number;
  y: number;
  width?: number;
  height?: number;
  lines: number;
}) {
  return (
    <>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="3"
        className={surface}
      />
      <Lines x={x + 7} y={y + 7} width={width - 14} count={lines} />
    </>
  );
}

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
    <App>
      {appHeader}
      <Box y={24} height={34} lines={2} />
      <Box y={64} lines={2} />
    </App>
  ),
  tabs: (
    <App>
      {appHeader}
      {drawnTabs}
      <Box y={39} width={68} lines={4} />
      <Box x={120} y={39} width={30} height={27} lines={2} />
      <Box x={120} y={72} width={30} lines={2} />
    </App>
  ),
  form: (
    <>
      <rect width="160" height="22" className={surface} />
      <rect x="40" y="8" width="40" height="6" rx="2" className={text} />
      <rect x="40" y="30" width="80" height="54" rx="3" className={surface} />
      <Lines x={47} y={37} width={66} count={4} />
      <rect y="84" width="160" height="16" className={surface} />
      <rect x="40" y="88" width="18" height="7" rx="2" className={accent} />
    </>
  ),
  steps: (
    <>
      <rect width="160" height="22" className={surface} />
      <rect x="18" y="8" width="40" height="6" rx="2" className={text} />
      {[34, 46, 58, 70].map((y, index) => (
        <g key={y}>
          <circle
            cx="117"
            cy={y + 2}
            r="3"
            className={index === 1 ? accent : text}
          />
          <rect x="124" y={y} width="18" height="4" rx="2" className={text} />
        </g>
      ))}
      <rect x="18" y="30" width="84" height="46" rx="3" className={surface} />
      <Lines x={25} y={37} width={70} count={3} />
      <rect y="84" width="160" height="16" className={surface} />
      <rect x="18" y="88" width="18" height="7" rx="2" className={accent} />
    </>
  ),
  overview: (
    <App>
      {appHeader}
      <Box y={24} lines={6} />
    </App>
  ),
  overviewFilters: (
    <App>
      {appHeader}
      <rect x="46" y="24" width="50" height="9" rx="2" className={surface} />
      <rect x="100" y="24" width="22" height="9" rx="2" className={surface} />
      <Box y={39} lines={5} />
    </App>
  ),
  overviewTabs: (
    <App>
      {appHeader}
      {drawnTabs}
      <Box y={39} lines={5} />
    </App>
  ),
  overviewArea: (
    <App hasBackArrow>
      {appHeader}
      <Box y={24} lines={6} />
    </App>
  ),
  searchSuggestions: (
    <App>
      <Box y={10} lines={0} />
      <rect x="6" y="8" width="24" height="9" rx="2" className={accent} />
      <rect x="6" y="21" width="76" height="48" rx="3" className={muted} />
      <Lines x={13} y={29} width={62} count={3} />
    </App>
  ),
  searchCommand: (
    <>
      {list}
      <rect x="36" y="14" width="88" height="62" rx="4" className={surface} />
      <rect x="43" y="21" width="74" height="9" rx="2" className={accent} />
      <Lines x={43} y={38} width={74} count={3} />
    </>
  ),
  searchRecords: (
    <App>
      <rect x="46" y="10" width="104" height="58" rx="3" className={surface} />
      {[53, 101].map((x) =>
        [18, 35, 52].map((y) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="42"
            height="9"
            rx="2"
            className={muted}
          />
        ))
      )}
      <rect x="46" y="76" width="24" height="7" rx="2" className={accent} />
    </App>
  ),
  searchResults: (
    <App>
      <rect x="46" y="9" width="70" height="6" rx="2" className={text} />
      {drawnTabs}
      <Box y={39} height={26} lines={2} />
      <Box y={71} lines={2} />
    </App>
  ),
  searchRecordResults: (
    <App>
      {appHeader}
      {[46, 72, 98].map((x) => (
        <rect
          key={x}
          x={x}
          y="24"
          width="22"
          height="9"
          rx="2"
          className={surface}
        />
      ))}
      <Box y={39} lines={5} />
    </App>
  ),
  startChoice: (
    <App hasBackArrow>
      <rect x="46" y="9" width="40" height="6" rx="2" className={text} />
      {[24, 40, 56].map((y, index) => (
        <g key={y}>
          <rect
            x="46"
            y={y}
            width="74"
            height="12"
            rx="2"
            className={surface}
          />
          <circle
            cx="112"
            cy={y + 6}
            r="2.5"
            className={index === 0 ? accent : text}
          />
        </g>
      ))}
      <rect x="46" y="76" width="18" height="7" rx="2" className={accent} />
    </App>
  ),
  startShortcuts: (
    <App>
      <rect x="46" y="9" width="104" height="10" rx="2" className={accent} />
      {[46, 64, 82, 100].map((x) => (
        <rect
          key={x}
          x={x}
          y="25"
          width="14"
          height="14"
          rx="2"
          className={surface}
        />
      ))}
      <Box y={45} width={68} lines={4} />
      <Box x={120} y={25} width={30} lines={5} />
    </App>
  ),
  startOperations: (
    <App>
      <rect x="46" y="9" width="40" height="6" rx="2" className={text} />
      {[46, 73, 100, 127].map((x) => (
        <g key={x}>
          <rect
            x={x}
            y="22"
            width="23"
            height="17"
            rx="2"
            className={surface}
          />
          <rect
            x={x + 4}
            y="27"
            width="11"
            height="7"
            rx="2"
            className={accent}
          />
        </g>
      ))}
      <Box y={45} height={19} lines={1} />
      <rect x="46" y="70" width="104" height="30" rx="3" className={surface} />
      {[10, 16, 13, 20, 15, 18, 8].map((height, index) => (
        <rect
          key={index}
          x={54 + index * 13}
          y={96 - height}
          width="9"
          height={height}
          rx="1"
          className={text}
        />
      ))}
    </App>
  ),
  startPersonal: (
    <App>
      <Box y={9} width={68} height={26} lines={2} />
      <Box y={41} width={68} height={28} lines={1} />
      <rect x="53" y="58" width="18" height="6" rx="2" className={accent} />
      <Box y={75} width={68} lines={2} />
      <Box x={120} y={9} width={30} height={37} lines={3} />
    </App>
  ),
  approval: (
    <App hasBackArrow>
      {appHeader}
      <Box y={25} height={34} lines={2} />
      <rect x="46" y="65" width="104" height="35" rx="3" className={surface} />
      {[53, 71].map((x, index) => (
        <circle
          key={x}
          cx={x + 6}
          cy="79"
          r="6"
          className={index === 0 ? accent : text}
        />
      ))}
      <path
        d="m56.5 79 2 2 3.5-4"
        className="fill-none stroke-white dark:stroke-neutral-800"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </App>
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
