 import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import homelayout from "../HomeLayout/homelayout";
import Home from "../Components/Home";
import HomeData from "../Components/HomeData";
import HomeDataDetails from "../Components/HomeDataDetails";


const router = createBrowserRouter([
  {
    path: "/",
    Component: homelayout,
    children: [
        {
            path: '',
            element: <Home></Home>,
            loader: () => fetch('/data.json')
        },
        {
            path: "/details/:id",
            element: <HomeData></HomeData>,
            loader: () => fetch('/data.json')
        },
        {
            path: "/details/:id",
            element: <HomeDataDetails></HomeDataDetails>,
              loader: () => fetch('/data.json')
        },
        {
          
        }
        
    ]
  },
]);

export default router