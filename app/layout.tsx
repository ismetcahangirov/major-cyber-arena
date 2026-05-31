import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MAJOR CYBER ARENA | Bakıda Yeni Nəsil Gaming',
  description:
    'Bakıda ən premium gaming arena. CS2, DOTA 2, VALORANT. Professional setup, VIP experience. Yasamal rayonu, Baku.',
  keywords: 'gaming arena, baku, azerbaijan, cs2, dota2, valorant, cyber cafe',
  openGraph: {
    title: 'MAJOR CYBER ARENA',
    description: 'Bakıda Yeni Nəsil Gaming Arena',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="az">
      <head>
        {/* Google Fonts – loaded via <link> for build-env compatibility */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Rajdhani:wght@500;600&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
