import { HexGrid } from "./HexGrid";
import { FloatingCoords } from "./FloatingCoords";
import { ScanlineSweep } from "./ScanlineSweep";
import { DataStreams } from "./DataStreams";
import { MatrixRain } from "./MatrixRain";

/** Fixed full-viewport background behind all content. */
export function HudBackground() {
  return (
    <div aria-hidden className="fixed inset-0 z-0">
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 30%, #120a0e 0%, #08060a 75%)" }} />
      <HexGrid />
      <DataStreams />
      <FloatingCoords />
      <MatrixRain side="left" />
      <MatrixRain side="right" />
      <ScanlineSweep />
    </div>
  );
}
