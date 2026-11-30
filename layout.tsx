import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"UDSM Campus Navigator | Explore · Navigate · Discover",description:"An independent student-developed campus discovery and navigation prototype for the University of Dar es Salaam."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
