import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import {createBrowserRouter , RouterProvider} from "react-router-dom"
import SecondPage from './SecondPage';

const router = createBrowserRouter([
  {path: "/" , element: <App/>},
  {path: "/secondpage" , element: <SecondPage/>}
]) 
//const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );


createRoot(document.getElementById("root")).render(
  <StrictMode>
  <RouterProvider router={router}/>
  </StrictMode>
)