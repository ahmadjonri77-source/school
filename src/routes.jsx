import { createBrowserRouter } from "react-router-dom";
import Dashboard from "./layouts/Dashboard";
import Oqituvchilar from "./layouts/Oquituvchilar";
import Oquvchilar from "./layouts/Oquvchilar";
import Login from "./layouts/login";
import ProtectRoute from "./components/ProtectRoute";
import Asosiy from "./layouts/Asosiy";

export const route = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectRoute>
        <Dashboard />
      </ProtectRoute>
),
    children: [
        {
        index: true,
        element: <Asosiy />,
      },
      {
        path: "/dashboard/oqituvchilar",
        element: <Oqituvchilar />,
      },
      {
        path: "/dashboard/oquvchilar",
        element: <Oquvchilar />,
      },
    ],
  },
]);
