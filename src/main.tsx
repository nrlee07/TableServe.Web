import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "./index.css";
import ErrorPage from "./ErrorPage";
import MenuItemCreatePage from "./menuItems/MenuItemCreatePage";
import MenuItemEditPage from "./menuItems/MenuItemsPage";
import MenuItemsPage from "./menuItems/MenuItemsPage";
import OrderItemCreatePage from "./orderItems/OrderItemCreatePage";
import OrderItemEditPage from "./orderItems/OrderItemEditPage";
import StaffCreatePage from "./staff/StaffCreatePage";
import StaffEditPage from "./staff/StaffEdit";


import StaffPage from "./staff/StaffPage";
import Layout from "./Layout";
import OrdersPage from "./order/OrderPage";
import OrderDetailPage from "./order/OrderDetailPage";
import CategoriesPage from "./category/CategoryPage";
import CategoryDetailPage from "./category/CategoryDetailPage";
import IndexPage from "./IndexPage";
import App from "./App";
import SignInPage from "./account/SignInPage";

const router = createBrowserRouter([
   {
     path: "/",
     element: <App />,             // outer wrapper — holds Context + Toaster
     errorElement: <ErrorPage />,  // moved up here from the Layout route
     children: [
       { path: "signin", element:<SignInPage /> },   // sibling of Layout → no shell
  {
    element: <Layout />,
    children: [
      { index: true, element: <IndexPage /> },
      { path: "menuitems", element: <MenuItemsPage /> },
      { path: "menuitems/create", element: <MenuItemCreatePage /> },
      { path: "menuitems/edit/:id", element: <MenuItemEditPage /> },
      { path: "orders", element: <OrdersPage /> },
      { path: "orders/detail/:id", element: <OrderDetailPage /> },
      {
        path: "orders/detail/:id/orderitem/create",
        element: <OrderItemCreatePage />,
      },
      {
        path: "orders/detail/:id/orderitem/edit/:itemId",
        element: <OrderItemEditPage />,
      },
      { path: "categories", element: <CategoriesPage /> },
      { path: "categories/detail/:id", element: <CategoryDetailPage /> },
      { path: "staff", element: <StaffPage /> },
      { path: "staff/create", element: <StaffCreatePage /> },
      { path: "staff/edit/:id", element: <StaffEditPage /> },
    ],
   },
  ],
 },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
