/* eslint-disable prettier/prettier */
import React, { Suspense, useEffect } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { CSpinner, useColorModes } from '@coreui/react'

import './scss/style.scss'
import './scss/examples.scss'

// Layout
const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'))

// 🔐 AUTH PAGES
const Login = React.lazy(() => import('./views/login/Login.js'))
const Signup = React.lazy(() => import('./views/signup/Signup.js'))

const App = () => {
  const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
  const storedTheme = useSelector((state) => state.theme)

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.href.split('?')[1])
    const theme = urlParams.get('theme') && urlParams.get('theme').match(/^[A-Za-z0-9\s]+/)[0]

    if (theme) setColorMode(theme)
    if (isColorModeSet()) return

    setColorMode(storedTheme)
  }, [])

  return (
    <HashRouter>
      <Suspense
        fallback={
          <div style={{
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}>
            <CSpinner color="primary" />
          </div>
        }
      >
        <Routes>

          {/* 🔐 AUTH ROUTES (NO SIDEBAR) */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* 🔥 DASHBOARD LAYOUT */}
          <Route path="*" element={<DefaultLayout />} />

        </Routes>
      </Suspense>
    </HashRouter>
  )
}

export default App
