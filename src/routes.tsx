import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Core from "@/view";

export default function AppRouter() {
  const router = createBrowserRouter([
    {
      children: [
        { path: "/", element: <Core /> },
        {
          path: "/*",
          element: <>404</>,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}
