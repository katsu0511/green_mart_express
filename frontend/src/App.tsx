import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AuthProviderWrapper from '@/components/Templates/AuthProviderWrapper/AuthProviderWrapper';
import ModalProviderWrapper from '@/components/Templates/ModalProviderWrapper/ModalProviderWrapper';
import ThemeProviderWrapper from '@/components/Templates/ThemeProviderWrapper/ThemeProviderWrapper';
import MainLayout from '@/components/Templates/MainLayout/MainLayout';
import ProductListPage from '@/pages/ProductListPage/ProductListPage';
import ProductDetailPage from '@/pages/ProductDetailPage/ProductDetailPage';
import RequireUnauth from '@/components/Templates/RequireUnauth/RequireUnauth';
import LoginPage from '@/pages/LoginPage/LoginPage';
import SignupPage from '@/pages/SignupPage/SignupPage';
import RequireCustomerAuth from '@/components/Templates/RequireCustomerAuth/RequireCustomerAuth';
import CartPage from'@/pages/CartPage/CartPage';
import CheckoutPage from '@/pages/CheckoutPage/CheckoutPage';
import OrderListPage from '@/pages/OrderListPage/OrderListPage';
import OrderDetailPage from '@/pages/OrderDetailPage/OrderDetailPage';
import RequireAdminAuth from '@/components/Templates/RequireAdminAuth/RequireAdminAuth';
import AdminPage from '@/pages/AdminPage/AdminPage';
import AdminProductListPage from '@/pages/AdminProductListPage/AdminProductListPage';
import AdminProductDetailPage from '@/pages/AdminProductDetailPage/AdminProductDetailPage';
import AdminProductAddPage from '@/pages/AdminProductAddPage/AdminProductAddPage';
import AdminProductEditPage from '@/pages/AdminProductEditPage/AdminProductEditPage';
import AdminCategoryListPage from '@/pages/AdminCategoryListPage/AdminCategoryListPage';
import AdminCategoryAddPage from '@/pages/AdminCategoryAddPage/AdminCategoryAddPage';
import AdminCategoryEditPage from '@/pages/AdminCategoryEditPage/AdminCategoryEditPage';
import AdminOrderMonthPage from '@/pages/AdminOrderMonthPage/AdminOrderMonthPage';
import AdminOrderListPage from '@/pages/AdminOrderListPage/AdminOrderListPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProviderWrapper>
        <ModalProviderWrapper>
          <ThemeProviderWrapper>
            <MainLayout>
              <Routes>

                <Route path='/' element={<ProductListPage />} />
                <Route path='/products/:id' element={<ProductDetailPage />} />

                <Route element={<RequireUnauth />}>
                  <Route path='/login' element={<LoginPage />} />
                  <Route path='/signup' element={<SignupPage />} />
                </Route>

                <Route element={<RequireCustomerAuth />}>
                  <Route path='/cart' element={<CartPage />} />
                  <Route path='/checkout' element={<CheckoutPage />} />
                  <Route path='/orders' element={<OrderListPage />} />
                  <Route path='/orders/:id' element={<OrderDetailPage />} />
                </Route>

                <Route element={<RequireAdminAuth />}>
                  <Route path='/admin' element={<AdminPage />} />
                  <Route path='/admin/products' element={<AdminProductListPage />} />
                  <Route path='/admin/products/:id' element={<AdminProductDetailPage />} />
                  <Route path='/admin/products/add' element={<AdminProductAddPage />} />
                  <Route path='/admin/products/:id/edit' element={<AdminProductEditPage />} />
                  <Route path='/admin/categories' element={<AdminCategoryListPage />} />
                  <Route path='/admin/categories/add' element={<AdminCategoryAddPage />} />
                  <Route path='/admin/categories/:id/edit' element={<AdminCategoryEditPage />} />
                  <Route path='/admin/orders/months' element={<AdminOrderMonthPage />} />
                  <Route path='/admin/orders' element={<AdminOrderListPage />} />
                </Route>

              </Routes>
            </MainLayout>
          </ThemeProviderWrapper>
        </ModalProviderWrapper>
      </AuthProviderWrapper>
    </BrowserRouter>
  );
}
