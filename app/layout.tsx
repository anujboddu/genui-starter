export const metadata = {
  title: "GenUI Starter",
  description: "A minimal catalog-driven Generative UI demo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#fafafa" }}>{children}</body>
    </html>
  );
}
