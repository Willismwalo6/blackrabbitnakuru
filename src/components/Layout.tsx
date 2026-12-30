import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'
import WhatsAppFab from './WhatsAppFab'
import CookieNotice from './CookieNotice'
import { CartProvider } from '../lib/cart'
import { menuItems } from '../data/menu'

export default function Layout() {
  const { pathname, hash } = useLocation()
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    setEntered(false)
    const id = window.requestAnimationFrame(() => setEntered(true))
    return () => window.cancelAnimationFrame(id)
  }, [pathname])

  useEffect(() => {
    if (!hash) return
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 100)
    return () => window.clearTimeout(t)
  }, [pathname, hash])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const nodes = document.querySelectorAll<HTMLElement>('[data-parallax]')
      nodes.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return
        const offset = -rect.top * 0.06
        el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0) scale(1.05)`
      })
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [pathname])

  return (
    <CartProvider catalog={menuItems}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" key={pathname} className={`page ${entered ? 'page--in' : ''}`}>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
      <CookieNotice />
    </CartProvider>
  )
}
