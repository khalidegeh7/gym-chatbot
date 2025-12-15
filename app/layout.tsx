import "./globals.css";

export const metadata = {
  title: "Gym Chatbot",
  description: "AI-powered FAQ assistant for gyms.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
