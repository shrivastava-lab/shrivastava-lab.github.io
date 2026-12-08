import { Libre_Franklin } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const franklin = Libre_Franklin({ subsets: ['latin'], variable: '--font-franklin', display: 'swap' })

export const metadata = {
  title: 'Shrivastava Lab',
  description:
    'The research in our lab ranges from exploring bacterial cell biology to investigating how oral and gut microbiomes influence human health'
}

export default function RootLayout({ children }) {
  return (
    <html lang='en' className={franklin.variable}>
      <body id="outer-container" className={franklin.className}>
        <Navbar/>
        <main className='mt-16'>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
