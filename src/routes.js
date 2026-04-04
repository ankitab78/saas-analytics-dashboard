import React from 'react'

// Dashboard
const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))

// ❌ LOGIN REMOVE FROM HERE

// Pages
const Websites = React.lazy(() => import('./views/websites/Websites'))
const Analytics = React.lazy(() => import('./views/analytics/Analytics'))
const Insights = React.lazy(() => import('./views/insights/Insights'))
const Settings = React.lazy(() => import('./views/settings/Settings'))

const Profile = React.lazy(() => import('./views/profile/Profile.js'))
const Security = React.lazy(() => import('./views/security/Security.js'))
const Billing = React.lazy(() => import('./views/billing/Billing.js'))

const routes = [
  { path: '/', exact: true, name: 'Dashboard', element: Dashboard },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },

  { path: '/websites', name: 'Websites', element: Websites },
  { path: '/analytics', name: 'Analytics', element: Analytics },
  { path: '/insights', name: 'AI Insights', element: Insights },
  { path: '/settings', name: 'Settings', element: Settings },

  { path: '/profile', name: 'Profile', element: Profile },
  { path: '/security', name: 'Security', element: Security },
  { path: '/billing', name: 'Billing', element: Billing },
]

export default routes
