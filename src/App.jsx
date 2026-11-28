
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'


// my code up

import Home from './components/Home';
import Shop from './components/Shop';
import Product from './components/Product';
import Cart   from './components/Cart'
import Checkout from './components/Checkout'
import Login from './components/admin/Login'
import { ToastContainer, toast } from 'react-toastify';
import Dashboard from './components/admin/Dashboard';
import { AdminRequireAuth } from './components/admin/AdminRequireAuth';
import { default as ShowCategories } from './components/admin/category/Show';
import { default as CreateCategory } from './components/admin/category/Create'
import { default as EditCategory } from './components/admin/category/Edit';
import { default as ShowBrands } from './components/admin/brand/Show';
import { default as CreateBrand } from './components/admin/brand/Create'
import { default as EditBrand } from './components/admin/brand/Edit';
import { default as ShowProducts } from './components/admin/product/Show';
import { default as CreateProduct } from './components/admin/product/Create'
import { default as EditProduct } from './components/admin/product/Edit';

//student practice statr
import { default as ShowStudents } from './components/admin/student/Show';
import { default as CreateStudent } from './components/admin/student/Create';
// student practice end



import Register from './components/Register'
import { default as UserLogin } from './components/Login'
import Profile from './components/front/Profile';
import OrderDetail from './components/admin/orders/OrderDetail';
import ShowOrders from './components/admin/orders/ShowOrders';
import { RequireAuth } from './components/RequireAuth';
import Confirmation from './components/Confirmation';
import MyOrders from './components/front/MyOrders';
import {default as UserOrderDetail} from './components/front/OrderDetail';
import Shipping from './components/admin/shipping/Shipping';



const PageTitle = () => {
  const location = useLocation();

   useEffect(() => {

   if (location.pathname === '/') {
      document.title = 'Online Shopping in Banglades';
   } else if (location.pathname === '/shop') {
      document.title = 'Shop';
   } else if (location.pathname === '/cart') {
      document.title = 'Cart';
   } else if (location.pathname === '/checkout') {
      document.title = 'Checkout';
   } else if(location.pathname === '/account') {
     document.title  = 'Account';
   } else if (location.pathname === '/account/login') {
      document.title = 'Login';
   } else if (location.pathname === '/account/register') {
      document.title = 'Register';
   } else if (location.pathname === '/admin/login') {
      document.title = 'Admin Login';
   } else if (location.pathname === '/admin/dashboard') {
      document.title = 'Dashboard';
   } else if (location.pathname === '/admin/categories') {
      document.title = 'Categories';
   } else if (location.pathname === '/admin/brands') {
      document.title = 'Brands';
   } else if (location.pathname === '/admin/products') {
      document.title = 'Products';
   } else if (location.pathname === '/account/orders') {
      document.title = 'Orders';
   } else if(location.pathname === '/admin/orders') {
      document.title = 'Orders';
   } else if(location.pathname === '/admin/users') {
      document.title = 'users';
   } else {
      document.title = 'E-commerce';
   }

   }, [location.pathname]);   

  return null;

};

const App = () => {
  return (
    <>
      <BrowserRouter>

         <PageTitle />

         <Routes>
           {/* User Routes  */}
           <Route path='/' element={<Home/>}/>
           <Route path='/shop' element={<Shop/>}/>
           <Route path='/product/:id' element={<Product/>}/>
           <Route path='/cart' element={<Cart/>}/>
           {/* <Route path='/checkout' element={<Checkout/>}/> */}
           <Route path='/account/register' element={<Register/>}/>
           <Route path='/account/login' element={<UserLogin/>}/>
           <Route path='/admin/login' element={<Login/>}/>

           <Route path='/account' element={
               <RequireAuth>
                <Profile/>
               </RequireAuth>
            }/>

            <Route path='/account/orders' element={
               <RequireAuth>
                <MyOrders/>
               </RequireAuth>
            }/>

            <Route path='/checkout' element={
               <RequireAuth>
                <Checkout/>
               </RequireAuth>
            }/>

            <Route path='/order/confirmation/:id' element={
               <RequireAuth>
                <Confirmation/>
               </RequireAuth>
            }/>


            <Route path='/account/orders/details/:id' element={
               <RequireAuth>
                <UserOrderDetail/>
               </RequireAuth>
            }/>

            
            
           
           {/* Admin Routes */}
           <Route path='/admin/dashboard' element={
               <AdminRequireAuth>
                <Dashboard/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/categories' element={
               <AdminRequireAuth>
                 <ShowCategories/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/categories/create' element={
               <AdminRequireAuth>
                 <CreateCategory/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/categories/edit/:id' element={
               <AdminRequireAuth>
                  <EditCategory/>
               </AdminRequireAuth>
            }/>

            {/* Student practice start */}

            <Route path='/admin/students' element={
               <AdminRequireAuth>
                  <ShowStudents/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/students/create' element={
               <AdminRequireAuth>
                  <CreateStudent/>
               </AdminRequireAuth>
            }/>

            {/* Studdent practice end */}



            <Route path='/admin/brands' element={
               <AdminRequireAuth>
                  <ShowBrands/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/brands/create' element={
               <AdminRequireAuth>
                  <CreateBrand/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/brands/edit/:id' element={
               <AdminRequireAuth>
                  <EditBrand/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/products' element={
               <AdminRequireAuth>
                  <ShowProducts/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/products/create' element={
               <AdminRequireAuth>
                  <CreateProduct/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/products/edit/:id' element={
               <AdminRequireAuth>
                  <EditProduct/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/orders' element={
               <AdminRequireAuth>
                  <ShowOrders/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/orders/:id' element={
               <AdminRequireAuth>
                  <OrderDetail/>
               </AdminRequireAuth>
            }/>

            <Route path='/admin/shipping' element={
               <AdminRequireAuth>
                  <Shipping/>
               </AdminRequireAuth>
            }/>

           
         </Routes>
        
      </BrowserRouter>
       <ToastContainer />
    </>
  )
}

export default App
