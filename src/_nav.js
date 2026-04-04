import React from 'react'
import CIcon from '@coreui/icons-react'

import {
  cilChartPie,
  cilNotes,
  cilPencil,
  cilSpeedometer,
  cilStar
} from '@coreui/icons'

import { CNavItem, CNavTitle } from '@coreui/react'


const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
  },

  {
    component: CNavTitle,
    name: 'Analytics Platform',
  },

  {
    component: CNavItem,
    name: 'Websites',
    to: '/websites',
    icon: <CIcon icon={cilNotes} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'Analytics',
    to: '/analytics',
    icon: <CIcon icon={cilChartPie} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'AI Insights',
    to: '/insights',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
  },

  {
    component: CNavItem,
    name: 'Settings',
    to: '/settings',
    icon: <CIcon icon={cilPencil} customClassName="nav-icon" />,
  },
]

export default _nav