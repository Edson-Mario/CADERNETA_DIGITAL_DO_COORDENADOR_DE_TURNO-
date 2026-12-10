import { createBrowserRouter, Navigate } from 'react-router'
import { LoginPage } from './pages/LoginPage'
import { DashboardLayout } from './layouts/DashboardLayout'

export const router = createBrowserRouter([
  { path: '/', Component: LoginPage },
  { path: '/app', element: <Navigate to="/app/visao-geral" replace /> },
  { path: '/app/:section', Component: DashboardLayout },
  { path: '*', element: <Navigate to="/" replace /> },
])
