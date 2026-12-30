import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Register from "./pages/Register"
import { useEffect, useState } from "react"
import Error from "./components/notifications/Error.tsx";
import Success from "./components/notifications/Success.tsx";
import Login from "./pages/Login";
// import Home from "./pages/Home";
import CampusFeed from "./feed/CampusFeed";
// import Confession from "./feed/Confession.tsx";


function App() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!error && !success) return;

    const timer = setTimeout(() => {
      setError(null);
      setSuccess(null);
    }, 3000);

    return () => clearTimeout(timer);

  }, [error, success]);

  const router = createBrowserRouter([
    {
      path: "/register",
      element: (
        <Register
          setError={setError}
          setSuccess={setSuccess}
        />
      ),
    },
    {
      path: "/login",
      element: (
        <Login
          setError={setError}
          setSuccess={setSuccess}
        />
      ),
    },

    {
      path: "/campus-feed",
      element: <CampusFeed setError={setError}
        setSuccess={setSuccess} />,
      children: [
        // {
        //   path: "/campus-feed",
        //   element: (
        //     <CampusFeed
        //       setError={setError}
        //       setSuccess={setSuccess}
        //     />
        //   ),
        // },
        // {
        //   path: "/confession",
        //   element: <Confession
        //     setError={setError}
        //     setSuccess={setSuccess}
        //   />
        // },
      ],
    },
  ]);

  return (
    <>
      <Success success={success} onClose={() => setSuccess(null)} />
      <Error error={error} onClose={() => setError(null)} />

      <RouterProvider router={router} />
    </>
  )
}

export default App
