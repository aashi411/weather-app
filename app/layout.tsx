import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              const t = localStorage.getItem("theme");
              if (t === "dark") {
                document.documentElement.classList.add("dark");
              }
            `,
          }}
        />
      </head>

      <body>{children}</body>
    </html>
  )
}
