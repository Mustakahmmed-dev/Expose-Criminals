import "./globals.css";
import Navbar from "@/components/Header/Navbar";

export const metadata = {
  title: "Expose Criminals",
  description: "Expose Criminals is a platform dedicated to sharing information about criminals and their activities. Our mission is to raise awareness and promote safety by providing a space for users to share and access information about criminal activities in their communities.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <Navbar> </Navbar>
        {children}

      </body>
    </html>
  );
}
