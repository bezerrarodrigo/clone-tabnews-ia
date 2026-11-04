import "./globals.css";
import { ThemeProvider } from "./providers";
import { ThemeToggle } from "./components/ThemeToggle";

export const metadata = { title: "Nomes" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <ThemeProvider>
          <ThemeToggle />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
