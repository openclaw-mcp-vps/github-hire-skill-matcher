import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GitHire – Match Job Requirements to GitHub Profiles',
  description: 'Analyze GitHub profiles against job descriptions. Score technical fit based on real code contributions, language usage, and project complexity.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b23ef2b4-5309-4f33-bf73-5cb21d808967"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
