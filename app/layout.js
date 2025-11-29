import "./globals.css";
import { Josefin_Sans } from "next/font/google";
import { Providers } from "./providers";

const josefin = Josefin_Sans({ subsets: ["latin"] });

export const metadata = {
  title: "Parking Slot Finder",
  description: "Find available parking spots in real-time",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={josefin.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
