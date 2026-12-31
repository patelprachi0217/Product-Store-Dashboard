import type { Metadata } from "next";
import { IBM_Plex_Serif, Montserrat } from "next/font/google";
import "./globals.css";
import { ProductProvider } from "@/context/ProductContext";
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  variable: "--font-ibm",
  weight: ["400", "500", "600", "700"]
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Product Store Dashboard",
  description: "Manage your online store products and performance",
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSerif.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ProductProvider>
          {children}
          <ToastContainer position="top-right" autoClose={3000} />
        </ProductProvider>
      </body>
    </html>
  )
}
