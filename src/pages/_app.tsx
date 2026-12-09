import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Besley, Work_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const besley = Besley({
  subsets: ["latin", "latin-ext"],
  variable: "--font-besley",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-work-sans",
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${besley.variable} ${workSans.variable} app-root`}>
      <Header />
      <Component {...pageProps} />
      <Footer />
    </div>
  );
}
