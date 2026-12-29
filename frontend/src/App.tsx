import { Routes, Route } from "react-router-dom"
import Register from "./pages/Register"
import { useEffect, useState } from "react"
import Error from "./components/notifications/error";
import Success from "./components/notifications/success";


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

  return (
    <>
      <Success success={success} onClose={() => setSuccess(null)} />
      <Error error={error} onClose={() => setError(null)} />

      <Routes>

        <Route path="/register"
          element={
            <Register setError={setError} setSuccess={setSuccess} />
          }
        />

      </Routes>
    </>
  )
}

export default App
