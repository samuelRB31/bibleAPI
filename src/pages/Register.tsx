import { useState } from "react"
import { supabase } from "../lib/supabase"
import {Link,useNavigate,} from "react-router-dom"

import "./styles.css"

export default function Register() {
  const [email, setEmail] = useState("")
  const [password, setPassword] =
    useState("")

  const navigate = useNavigate()

  const handleRegister = async (
    e: React.FormEvent
  ) => {
    e.preventDefault()

    const { error } =
      await supabase.auth.signUp({
        email,
        password,
      })

    if (error) {
      alert(error.message)
      return
    }

    alert("Usuario registrado correctamente")

    // 🔥 cerrar sesión automática
    await supabase.auth.signOut()

    // 🔥 redirigir a login
    navigate("/login")
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>Registro</h1>

        <form
          onSubmit={handleRegister}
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
            Registrarse
          </button>
        </form>

        <p>
          ¿Ya tienes cuenta?{" "}
          <Link to="/login">
            Inicia sesion
          </Link>
        </p>

      </div>

    </div>
  )
}