export const metadata = {
  title: 'Karibu Near KE',
  description: 'Location-based matchmaking for people in Kenya',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
