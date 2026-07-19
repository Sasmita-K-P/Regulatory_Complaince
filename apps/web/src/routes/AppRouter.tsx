import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { DashboardShell } from '../components/DashboardShell'

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardShell />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
