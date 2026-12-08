import type { Metadata } from "next";
import AulasAoVivoPage from "./aulas-ao-vivo/page";

export const metadata: Metadata = {
  title: "Aulas ao Vivo | WOA Talk",
  description:
    "Conheça as aulas ao vivo, as aulas especiais e as modalidades de conversação da WOA Talk.",
  alternates: {
    canonical: "https://www.woatalk.com.br/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HomePage() {
  return <AulasAoVivoPage />;
}
