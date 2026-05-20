import "./globals.css";
import Navbar from "./components/Navbar";
import Providers from "@/app/providers";

export default function RootLayout({children}) {

  const bookings = ["Music Concert"];

  return (
    <html lang="en">

      <body>
        <Providers>

          <Navbar />
        {children}

        </Providers>
      </body>

    </html>
  );
}