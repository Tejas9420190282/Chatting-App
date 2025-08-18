
// App.js

import { useState } from 'react'

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from './component/Login';
import Register from './component/Register';
import TestChat from './component/TestChat';
import ChatPage from './component/ChatPage';

function App() {
  
  const [count, setCount] = useState(0);

  const router = createBrowserRouter([
    {
      path : "/",
      element : <><Login /></>
    },
    {
      path : "/register",
      element : <><Register /></>
    },

    {
      path : "/home",
      element : <><TestChat /></>
    },

    {
      path : "/chat-with-friend",
      element : <><ChatPage /></>
    },
  ])

  return (
    <>
        <RouterProvider router= {router} />
    </>
  )
}

export default App





