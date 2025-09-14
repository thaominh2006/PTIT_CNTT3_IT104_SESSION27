import React from "react";
import { createBrowserRouter } from "react-router-dom";
import About from "../page/Ex1/About";
import Contact from "../page/Ex1/Contact";
import HomePage from "../layouts/HomePage";
import Home from "../page/Ex1/Home";
import Product from "../layouts/Product";
import ProductList from "../page/Ex2/ProductList";
import ProductDetail from "../page/Ex2/ProductDetail";
import TaskList from "../page/Ex3/TaskList";
import TaskDetail from "../page/Ex3/TaskDetail";
import ProductListt from "../page/Ex4/ProductListt";
import BlogLayout from "../components/BlogLayout";
import Posts from "../page/Ex5/Posts";
import PostDetail from "../page/Ex5/PostDetail";

export const router = createBrowserRouter([
  //   Bai1
  // {
  //   path: "/",
  //   element: <HomePage></HomePage>,
  //   children: [
  //     {
  //       index: true,
  //       element: <Home></Home>,
  //     },
  //     {
  //       path: "about",
  //       element: <About></About>,
  //     },
  //     {
  //       path: "contact",
  //       element: <Contact></Contact>,
  //     },
  //   ],
  // },
  //   Bai2
  // {
  //   path: "/",
  //   element: <Product />,
  //   children: [
  //     {
  //       path: "products",
  //       element: <ProductList />,
  //     },
  //     {
  //       path: "products/:id",
  //       element: <ProductDetail />,
  //     },
  //   ],
  // },
  //  Bai3
  // {
  //   path: "/",
  //   element: <TaskList />,
  // },
  // {
  //   path: "/tasks/:id",
  //   element: <TaskDetail />,
  // },
  // {
  //   path: "/productlist",
  //   element: <ProductListt/>
  // },
  {
    path: "/blog",
    element: <BlogLayout />,
    children: [
      { path: "posts", element: <Posts /> },
      { path: "posts/:id", element: <PostDetail /> },
    ],
  },
]);
