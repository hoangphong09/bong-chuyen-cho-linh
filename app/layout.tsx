import type { Metadata } from "next";
import { Be_Vietnam_Pro, Dela_Gothic_One } from "next/font/google";
import SiteNav from "@/components/SiteNav";
import "./globals.css";

const body = Be_Vietnam_Pro({
  variable: "--font-body",
  weight: ["400", "500", "700"],
  subsets: ["latin", "vietnamese"],
});

const display = Dela_Gothic_One({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: {
    default: "Bóng chuyền cho Linh",
    template: "%s · Bóng chuyền cho Linh",
  },
  description:
    "Tìm hiểu bóng chuyền từ đầu: ba chạm, luật chơi, xoay vòng, các vị trí và kỹ năng cơ bản.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${body.variable} ${display.variable}`}>
      <body>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
