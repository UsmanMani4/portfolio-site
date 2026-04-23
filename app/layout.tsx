import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata = {
  title: 'Muhammad Usman Iftikhar Portfolio',
  description: 'Engineering with Intent — Intelligence over Automation',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-darkblue text-white">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
