import "./globals.css";
import { Manrope } from "next/font/google";
const font = Manrope({ subsets: ["latin"] });
export const metadata = { title: "Awais | Full-Stack Web Developer Portfolio", description: "Turning ideas into digital experiences. Portfolio of Awais, IT graduate and aspiring Full-Stack Web Developer." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={font.className}>{children}</body></html>;
}
