import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './root/Root';
import Home from './pages/Home';
import ListedBooks from './pages/ListedBooks';
import PagesToRead from './pages/PagesToRead';
import AboutBook from './pages/AboutBook';
import ErrorPage from './pages/ErrorPage';
import Kids from './pages/Kids';
import BestSell from './pages/BestSell';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
      {
        path:'/',
        element:<Home></Home>
      },
      {
        path:'/booklists',
        element:<ListedBooks></ListedBooks>,
        loader:()=>fetch('/books.json')
      },
      {
        path:'/readpages',
        element:<PagesToRead></PagesToRead>,
        loader:()=>fetch('/books.json')
      },
      {
        path:'/book/:id',
        element:<AboutBook></AboutBook>,
        loader:()=>fetch('/books.json')
      },
      {
        path:'/kids',
        element:<Kids></Kids>,
        loader:()=>fetch('/kids.json')
      },
      {
        path:'/best',
        element:<BestSell></BestSell>,
        loader:()=>fetch('/best.json')
      },
    ]
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
