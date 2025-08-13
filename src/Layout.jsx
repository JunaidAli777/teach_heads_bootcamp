import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { Outlet } from 'react-router-dom'
const Layout = ({ cartProps }) => {
  return (
    <>
      <Header cartProps={cartProps}/>
      <Outlet />
      <Footer />
    </>
  )
}

export default Layout
