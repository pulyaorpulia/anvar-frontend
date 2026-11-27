import "./globals.css";
import { Anton } from "next/font/google";
import SmoothScroll from "../components/SmoothScroll";
import Preloader from "../components/Preloader";
import Chrome from "../components/Chrome";
import Footer from "../components/Footer";
import { getSettings } from "../lib/api";
import Cursor from "../components/Cursor";

const anton = Anton({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "Anvar — Grafik dizayner",
  description: "Logotip, brending, packaging va prezentatsiyalar",
};

// Sahifa chizilishidan oldin ishlaydi: preloader shu sessiyada ko'rilgan bo'lsa belgi qo'yadi
const PRE_SCRIPT = `try{if(sessionStorage.getItem("pre-seen"))document.documentElement.dataset.pre="seen"}catch(e){}`;

export default async function RootLayout({ children }) {
  const settings = await getSettings();

  return (
    <html lang="uz" className={anton.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_SCRIPT }} />
      </head>
      <body>
        <SmoothScroll>
          <Preloader />
          <Cursor />
          <Chrome settings={settings} />
          <div className="page">{children}</div>
          <Footer settings={settings} />
        </SmoothScroll>
      </body>
    </html>
  );
}