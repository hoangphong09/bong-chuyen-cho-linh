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

// Lần đầu vào trang chủ (hoặc có ?welcome trên đường dẫn): hiện màn chào trước khi trang hiện ra.
const WELCOME_SCRIPT = `try{var s=location.search.indexOf("welcome")>-1;if(location.pathname==="/"&&(s||!localStorage.getItem("bcl-welcome-seen")))document.documentElement.classList.add("show-welcome")}catch(e){}`;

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
    // suppressHydrationWarning: script dưới đây có thể thêm class vào <html> trước khi React chạy.
    <html lang="vi" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: WELCOME_SCRIPT }} />
      </head>
      <body>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
