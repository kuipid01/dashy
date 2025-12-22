import "../globals.css";
import NavbarProtected from "../(protected)/_components/navbar-protected";
import { Toaster } from "sonner";
import { ReactQueryProviders } from "../(handlers)/provicder";
import { WebSocketProvider } from "@/components/websocket-provider";
import { Metadata } from "next";
import { ToastContainer } from "./_components/taost-container";
import AddingContent from "./contents/components/adding-content";

export const metadata: Metadata = {
  title: "Kuipid Dashboard",
  description: "Kuipid Dashboard ❤",
  keywords: "Kuipid, dashboard",
  icons: {
    icon: "/vercel.svg",
  },
  openGraph: {
    title: "Kuipid Dashboard",
    description: "Kuipid Dashboard ❤",
    url: "https://www.Kuipid.com",
    siteName: "Kuipid",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ToastContainer />
      <AddingContent />
      <Toaster richColors />
      <body style={{ fontFamily: "MilanesaSerif" }}>
        <div
          className={`lg:px-15 pt-[calc(40px+7vh)] lg:pt-[calc(40px+10vh)] flex flex-col gap-5  md:px-8 px-5  bg-primary min-h-screen antialiased`}
        >
          <WebSocketProvider>
            <ReactQueryProviders>
              <NavbarProtected />

              {children}
            </ReactQueryProviders>
          </WebSocketProvider>
        </div>
      </body>
    </html>
  );
}
