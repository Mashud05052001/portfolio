import {
  Bricolage_Grotesque,
  Geist,
  Geist_Mono,
  Inter,
} from "next/font/google";

const fontSans = Geist({ subsets: ["latin"], variable: "--font-geist" });

const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

// Only the dashboard uses these, so visitors don't download them.
const dashboardSans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: false,
});

const dashboardDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  preload: false,
});

export const fontVariables = [
  fontSans,
  fontMono,
  dashboardSans,
  dashboardDisplay,
].map(({ variable }) => variable);
