import { lazy } from 'react'
import { Route, Routes } from 'react-router'

const HomePage = lazy(() => import('@/pages/home'))
const AboutPage = lazy(() => import('@/pages/about'))

const AppRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/about' element={<AboutPage />} />
    </Routes>
  )
}

export default AppRoutes