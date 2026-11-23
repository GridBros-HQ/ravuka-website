type CitySkylineProps = {
  className?: string;
};

type Building = {
  x: number;
  width: number;
  height: number;
  step: number;
  antenna: boolean;
};

type LitWindow = {
  x: number;
  y: number;
  color: "brand-cyan" | "brand-yellow" | "brand-pink";
  opacity: number;
  twinkle: boolean;
};

function mulberry32(seed: number) {
  return function next() {
    let value = (seed += 0x6d2b79f5);
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function createBuildings(seed: number): Building[] {
  const random = mulberry32(seed);
  const buildings: Building[] = [];
  let x = -24;

  for (let index = 0; index < 12; index += 1) {
    const width = 72 + Math.floor(random() * 48);
    const height = 115 + Math.floor(random() * 150);
    buildings.push({
      x,
      width,
      height,
      step: Math.floor(random() * 24),
      antenna: random() > 0.68,
    });
    x += width + 10 + Math.floor(random() * 20);
  }

  return buildings;
}

const farBuildings = createBuildings(181);
const middleBuildings = createBuildings(429);
const nearBuildings = createBuildings(907);
nearBuildings[8] = { ...nearBuildings[8], height: 320, step: 32, antenna: true };

function createWindows(
  buildings: Building[],
  seed: number,
  maxWindows: number,
  maxTwinkles: number,
): LitWindow[] {
  const random = mulberry32(seed);
  const windows: LitWindow[] = [];
  const colors = ["brand-cyan", "brand-yellow", "brand-pink"] as const;

  buildings.forEach((building, buildingIndex) => {
    const columns = Math.floor((building.width - 18) / 14);
    const rows = Math.floor((building.height - 32) / 18);

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        if (random() > 0.34 || windows.length >= maxWindows) continue;

        const opacity = 0.5 + random() * 0.4;
        windows.push({
          x: building.x + 9 + column * 14,
          y: 420 - building.height + 22 + row * 18,
          color: colors[Math.floor(random() * colors.length)],
          opacity: Number(opacity.toFixed(2)),
          twinkle: windows.filter((window) => window.twinkle).length < maxTwinkles &&
            (buildingIndex + row + column) % 7 === 0,
        });
      }
    }
  });

  return windows;
}

const middleWindows = createWindows(middleBuildings, 611, 60, 6);
const nearWindows = createWindows(nearBuildings, 823, 60, 6);

function windowColorClass(color: LitWindow["color"]) {
  switch (color) {
    case "brand-cyan":
      return "fill-brand-cyan";
    case "brand-yellow":
      return "fill-brand-yellow";
    case "brand-pink":
      return "fill-brand-pink";
  }
}

function BuildingLayer({
  buildings,
  className,
}: {
  buildings: Building[];
  className: string;
}) {
  return (
    <g className={className}>
      {buildings.map((building, index) => {
        const top = 420 - building.height;

        return (
          <g key={`${building.x}-${index}`}>
            <rect
              x={building.x}
              y={top}
              width={building.width}
              height={building.height}
            />
            {building.step > 0 && (
              <rect
                x={building.x + building.width * 0.22}
                y={top - building.step}
                width={building.width * 0.56}
                height={building.step}
              />
            )}
            {building.antenna && (
              <rect
                x={building.x + building.width / 2 - 1}
                y={top - building.step - 14}
                width="2"
                height="14"
              />
            )}
          </g>
        );
      })}
    </g>
  );
}

function WindowLayer({ windows }: { windows: LitWindow[] }) {
  const twinkleWindows = windows.filter((window) => window.twinkle);
  const steadyWindows = windows.filter((window) => !window.twinkle);

  return (
    <>
      {steadyWindows.map((window, index) => (
        <rect
          key={`steady-${index}`}
          x={window.x}
          y={window.y}
          width="2"
          height="3"
          className={windowColorClass(window.color)}
          opacity={window.opacity}
        />
      ))}
      <g className="motion-safe:animate-pulse">
        {twinkleWindows.map((window, index) => (
          <rect
            key={`twinkle-${index}`}
            x={window.x}
            y={window.y}
            width="2"
            height="3"
            className={windowColorClass(window.color)}
            opacity={window.opacity}
          />
        ))}
      </g>
    </>
  );
}

export default function CitySkyline({ className }: CitySkylineProps) {
  return (
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <BuildingLayer buildings={farBuildings} className="fill-brand-purple/35" />
      <BuildingLayer buildings={middleBuildings} className="fill-brand-purple/60" />
      <WindowLayer windows={middleWindows} />
      <BuildingLayer buildings={nearBuildings} className="fill-brand-navy" />
      <WindowLayer windows={nearWindows} />
    </svg>
  );
}
