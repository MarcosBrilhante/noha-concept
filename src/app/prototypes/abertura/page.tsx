import { Instrument_Serif, Inter_Tight, Fraunces, Manrope, Newsreader, IBM_Plex_Mono } from "next/font/google";
import Harness from "./Harness";

const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-instrument" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--f-inter-tight" });
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT"], variable: "--f-fraunces" });
const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope" });
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--f-newsreader" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-plex-mono" });

export default function Page() {
  return (
    <div className={[instrument, interTight, fraunces, manrope, newsreader, plexMono].map((f) => f.variable).join(" ")}>
      <Harness />
    </div>
  );
}
