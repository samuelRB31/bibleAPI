import { useState } from "react"
import { supabase } from "../lib/supabase"
import { Link, useNavigate } from "react-router-dom"
import "./styles.css"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleLogin = async (
    e: React.FormEvent
  ) => {
    e.preventDefault()

    const { error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      })

    if (error) {
      alert(error.message)
      return
    }

    alert("Login exitoso")

    
    navigate("/Home")
  }

  return (
  <div className="auth-container">

    <div className="auth-card">

      <h1>Login</h1>

      <form
        onSubmit={handleLogin}
        className="auth-form"
      >
        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button type="submit">
          Iniciar Sesión
        </button>
      </form>

      <p>
        ¿No tienes cuenta?{" "}
        <Link to="/register">
          Registrate
        </Link>
      </p>

    </div>

  </div>
)
}