import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import HomePage from './pages/HomePage'
import PlantDetailPage from './pages/PlantDetailPage'

const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/plants/:id', element: <PlantDetailPage /> },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)


