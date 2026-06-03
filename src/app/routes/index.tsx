import NotFoundPage from '@/pages/not-found'
import { lazy } from 'react'
import { Route, Routes } from 'react-router'

const HomePage = lazy(() => import('@/pages/home'))
const AboutPage = lazy(() => import('@/pages/about'))

const ProductListPage = lazy(() => import('@/pages/product/product-list'))
const ProductDetailPage = lazy(() => import('@/pages/product/product-detail'))
const ProductCreatePage = lazy(() => import('@/pages/product/product-create'))

const AppRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/about' element={<AboutPage />} />

        <Route path="/products" >
          <Route index element={<ProductListPage />} />
          <Route path='create' element={<ProductCreatePage />} />
          <Route path=':id' element={<ProductDetailPage />} />
        </Route>

        <Route path='*' element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes