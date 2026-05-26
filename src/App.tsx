import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom"
import { useEffect, useState } from "react"
import { supabase } from "./lib/supabase"

import Favoritos from "./Favoritos"
import Home from "./Home"
import Informativa from "./Informativa"
import Original from "./Original"
import Verso from "./Versiculo"
import Login from "./pages/Login"
import Register from "./pages/Register"
import "./App.css"

function App() {
  const [session, setSession] = useState<any>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session)
      })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <Router>
      {/* 🔐 LOGIN FUERA DEL ROUTER NAV DEPENDE DE SESSION */}
      {!session ? (
        <Routes>
          <Route path="/*" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      ) : (
        <>
          <nav className="c-menu">
            <Link to="/Home">Home</Link>
            <Link to="/Favoritos">favoritos</Link>
            <Link to="/Informativa">informativa</Link>
            <Link to="/Original">Original</Link>

              <div className="user-section">

  <span className="user-email">
    {session.user.email}
  </span>

  <button
    className="logout-btn"
    onClick={handleLogout}
  >
    Logout
  </button>

</div>
          </nav>

          <Routes>
            <Route path="/Home" element={<Home />} />
            <Route path="/" element={<Home />} />
            <Route path="/Favoritos" element={<Favoritos />} />
            <Route path="/Informativa" element={<Informativa />} />
            <Route path="/Original" element={<Original />} />
            <Route path="/verso/:libro/:id" element={<Verso />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </>
      )}
    </Router>
  )
}

export default App