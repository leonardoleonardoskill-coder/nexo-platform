import './globals.css'

export const metadata = {
  title: 'NEXO – Smart Commerce Angola',
  description: 'Tudo o que precisas num só lugar. Qualidade, confiança e os melhores produtos para o teu dia a dia.',
  keywords: 'loja online, angola, luanda, compras, nexo',
  openGraph: {
    title: 'NEXO – Smart Commerce Angola',
    description: 'Tudo o que precisas num só lugar.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, padding: 0, background: '#F5F5F5' }}>
        {children}
      </body>
    </html>
  )
}
