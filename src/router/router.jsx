import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Register from "../register/Register";
import Login from "../login/Login";
import Validate from "../register/Validate";
import Home from "../home/Home";
import Loading from "../loader/Loading";

const router = createBrowserRouter([
        {
            path:"/",
            element:<Register></Register>
        },
        {
            path:"/validate/",
            element:<Validate></Validate>
        },
        {
            path:"/login/",
            element:<Login></Login>
        },
        {
            path:"/home/",
            element:<Home></Home>
        }
    ]);

export default router;
