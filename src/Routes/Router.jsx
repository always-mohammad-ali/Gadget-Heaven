import { createBrowserRouter } from "react-router-dom";
import ErrorPage from "../Components/ErroPage/ErrorPage";
import HomeLayout from "../Layouts/HomeLayout";
import CategorizeProduct from "../Components/CategorizeProduct/CategorizeProduct";


const router = createBrowserRouter([
    
    {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
            {
                path:"/category/:id",
                element: <CategorizeProduct></CategorizeProduct>,
                loader: () => fetch('/public/gadgetData.JSON')
            }
         ]
    },

])

export default router;