import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import Home from './Home.jsx';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import { DataProvider } from './context/Data.jsx';

let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/Home",
    element: <Home />,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <DataProvider>
    <RouterProvider router={router} />,
    </DataProvider>
  </StrictMode>,
)
