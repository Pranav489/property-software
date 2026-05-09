import Navbar from '@/components/Navbar/Navbar'
import { poppins, inter, dmSans, sourceSans } from './fonts'
import './globals.css'
import Footer from '@/components/Footer/Footer'

export const metadata = {
  title: 'Nashik Properties - Premium Property Marketplace',
  description: 'Buy, Rent, Sell Commercial, Residential & Agricultural Land',
}

export default function RootLayout({ children }) {
  return (
    <html 
      lang="en" 
      className={`${poppins.variable} ${inter.variable} ${dmSans.variable} ${sourceSans.variable}`}
    >
      <body className="font-body pt-20 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}