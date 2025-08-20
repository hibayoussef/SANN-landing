// src/router.js
import { createBrowserRouter } from "react-router-dom";
import Root from "../root";
import Home from "../modules/Home";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true, 
        element: <Home />,
      },
    ],
  },
]);

export default router;
