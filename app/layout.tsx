import { StarknetProvider } from "@/components/provider";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Starknet Africa Counter | Futuristic dApp",
  description: "Experience the future of Ethereum scaling with the Starknet counter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          outfit.className,
          "min-h-screen bg-background text-foreground antialiased",
        )}
      >
        <StarknetProvider>{children}</StarknetProvider>
      </body>
    </html>
  );
}
