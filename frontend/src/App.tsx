import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Register from "./pages/Register"
import { useEffect, useState } from "react"
import Error from "./components/notifications/Error.tsx";
import Success from "./components/notifications/Success.tsx";
import Login from "./pages/Login";
import Home from "./pages/Home";
import CampusFeed from "./feed/CampusFeed";
import Confession from "./feed/Confession.tsx";
import Meme from "./feed/Meme.tsx";
import Resource from "./feed/Resource.tsx";
import Thought from "./feed/Thought.tsx";
import requireAuth from "./services/requireAuth.ts";
import Profile from "./pages/Profile.tsx";
import YourPosts from "./pages/YourPosts.tsx";
import CreateLink from "./components/crud/createPosts/CreateLink.tsx";
import CreateConfession from "./components/crud/createPosts/CreateConfession.tsx";
import CreateThought from "./components/crud/createPosts/CreateThought.tsx";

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
      element: <Home />,
      loader: requireAuth,
      children: [
        {
          path: "/campus-feed",
          element: (
            <CampusFeed
              setError={setError}
              setSuccess={setSuccess}
            />
          ),
        },
        {
          path: "confession",
          element: (
            <Confession
              setError={setError}
              setSuccess={setSuccess}
            />
          )
        },
        {
          path: "meme",
          element: (
            <Meme
              setError={setError}
              setSuccess={setSuccess}
            />
          )
        },
        {
          path: "thought",
          element: (
            <Thought
              setError={setError}
              setSuccess={setSuccess}
            />
          )
        },
        {
          path: "resources",
          element: (
            <Resource
              setError={setError}
              setSuccess={setSuccess}
            />
          )
        },
        {
          path: "profile",
          element: (
            <Profile
              setError={setError}
              setSuccess={setSuccess}
            />
          )
        },

        {
          path: "/your-posts",
          loader: requireAuth,
          element: (
            <YourPosts
              setError={setError}
              setSuccess={setSuccess}
            />
          ),
          children: [
            {
              path: 't-resource',
              element: (
                <CreateLink
                  setError={setError}
                  setSuccess={setSuccess}
                />
              )
            },
            {
              path: 't-confession',
              element: (
                <CreateConfession
                  setError={setError}
                  setSuccess={setSuccess}
                />
              )
            },
            {
              path: 't-thought',
              element: (
                <CreateThought
                  setError={setError}
                  setSuccess={setSuccess}
                />
              )
            }
          ]
        },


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
