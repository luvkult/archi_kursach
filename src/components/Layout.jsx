import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import FloatingParticles from './FloatingParticles'

function Layout() {
  return (
    <>
      <FloatingParticles count={40} />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}

export default Layout

