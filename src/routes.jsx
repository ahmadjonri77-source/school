import { createBrowserRouter } from "react-router-dom";
import Dashboard from "./layouts/Dashboard";
import Oqituvchilar from "./layouts/Oquituvchilar";
import Oquvchilar from "./layouts/Oquvchilar";

export const route = createBrowserRouter([
  {
    path: "/",
    element: <Dashboard />,
    children: [
      {
        path: "/oqituvchilar",
        element: <Oqituvchilar />,
      },
      {
        path: "/oquvchilar",
        element: <Oquvchilar
         />,
      },
    ],
  },
]);
