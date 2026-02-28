import { createBrowserRouter } from "react-router";
import Mainlayout from "../../Layout/Mainlayout/Mainlayout";
import Home from "../HOme/Home";
import Register from "../Register/Register";

import Login from "../Login/Login";

export const router = createBrowserRouter([
  {
    path: "/",
    Component : Mainlayout,
    children :[
     {
           index : true,
            path : '/',
            Component : Home

     },
     {
         path : '/register',
            Component : Register
     }
     ,
     {
         path : '/login',
            Component : Login
     }

    ]
  },
]);