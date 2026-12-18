import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import RegisterPage from './pages/register/index.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import AboutUsPage from './pages/about-us/index.tsx';
import StatePage from './pages/state/index.tsx';
import RefPage from './pages/ref/index.tsx';

const router = createBrowserRouter([
  { path: '/',          element: <App /> },
  { path: '/register',  element: <RegisterPage /> },
  { path: '/about-us',  element: <AboutUsPage /> },
  { path: '/state',  element: <StatePage /> },
  { path: '/ref',  element: <RefPage /> },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
