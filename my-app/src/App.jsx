import { useState, useEffect } from "react"
import { Routes, Route} from 'react-router-dom'

import Navbar from './assets/components/navbar.jsx'

const App = () => {

  // Linking routes
  <Routes>
    <Route path='/' />
    <Route path='/nosotros' />
    <Route path='/tienda' />
  </Routes>

  return (
    <>
      <Navbar />
    </>
  )
}

export default App