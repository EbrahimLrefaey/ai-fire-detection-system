import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import AllAbout from './About/AllAbout';
import AllSign from './Sign/AllSign';

import {createBrowserRouter,RouterProvider,} from "react-router";
import AllMonitoring from './Monitoring/AllMonitoring';

let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/about",
    element: <AllAbout />,
  },
  {
    path: "/signup",
    element: <AllSign/>,
  },
  {
    path: "/monitor",
    element: <AllMonitoring/>,
  },
]);


ReactDOM.createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />,
);








