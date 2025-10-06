import { Geist, Geist_Mono ,Montserrat} from "next/font/google";
import "./globals.css";
import Header from "@/app/Component/Header";
import Footer from "@/app/Component/Footer";
import Parallax from "./Component/Parallax";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: 'Man Ray Portfolio',
  description: 'A multi-page site by Charlotte',
};


const montserrat = Montserrat({
subsets: ["latin"],
variable: '--font-montserrat', 
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} font-sans bg-[#F2F1ED]`}>
        <Parallax>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </Parallax>
      </body>
    </html>
  );
}
