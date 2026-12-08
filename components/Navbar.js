'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const links = [
  { route: '/research', name: 'Research' },
  { route: '/people', name: 'People' },
  { route: '/publication', name: 'Publications' },
  { route: '/software', name: 'Software' },
  { route: '/news', name: 'News' },
  { route: '/blog', name: 'Blog' },
  { route: '/join_us', name: 'Join Us' }
]

// The phone menu also lists Home; on desktop the lab name links home.
const mobileLinks = [{ route: '/', name: 'Home' }, ...links]

const Navbar = () => {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const isActive = (route) => (route === '/' ? pathname === '/' : pathname.startsWith(route))

  return (
    <header className='fixed top-0 inset-x-0 z-50 bg-white border-b border-gray-200'>
      <nav className='h-16 px-5 md:px-8 xl:px-12 flex items-center justify-between'>
        {/* Logo mark + lab name + affiliation */}
        <Link href='/' className='flex items-center gap-3 min-w-0' onClick={() => setOpen(false)}>
          <span className='shrink-0 size-9 rounded-lg bg-custom-red text-white font-semibold text-[15px] flex items-center justify-center'>
            SL
          </span>
          <span className='min-w-0'>
            <span className='block font-semibold text-xl text-gray-900 leading-tight'>Shrivastava Lab</span>
            <span className='block font-sans text-[11px] sm:text-xs text-gray-600 tracking-wide truncate'>
              Biodesign Institute · <span className='min-[360px]:hidden'>ASU</span>
              <span className='hidden min-[360px]:inline'>Arizona State University</span>
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className='hidden lg:flex items-center gap-1 font-sans text-[15px]'>
          {links.map((link) => (
            <li key={link.route}>
              <Link
                href={link.route}
                aria-current={isActive(link.route) ? 'page' : undefined}
                className={`relative px-3 py-2 transition-colors ${
                  isActive(link.route)
                    ? 'text-custom-red font-semibold after:absolute after:left-3 after:right-3 after:-bottom-[15px] after:h-0.5 after:bg-custom-red'
                    : 'text-gray-700 hover:text-custom-red'
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          type='button'
          className='lg:hidden -mr-2 p-2 text-gray-800'
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width='26' height='26' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round'>
            {open ? <path d='M6 6l12 12M18 6L6 18' /> : <path d='M4 7h16M4 12h16M4 17h16' />}
          </svg>
        </button>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <ul className='lg:hidden border-t border-gray-200 bg-white px-5 py-2 font-sans shadow-sm'>
          {mobileLinks.map((link) => (
            <li key={link.route}>
              <Link
                href={link.route}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.route) ? 'page' : undefined}
                className={`block py-3 text-base border-b border-gray-100 last:border-0 ${
                  isActive(link.route) ? 'text-custom-red font-semibold' : 'text-gray-800'
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export default Navbar