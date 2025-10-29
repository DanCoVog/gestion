'use client' // porque usa JS del cliente

import '../../../public/assets/css/signin.css'
import { useEffect } from 'react'

export default function SignIn() {
  useEffect(() => {
    // Cargar script externo de login
    const script = document.createElement('script')
    script.src = '/assets/js/userlogin.js'
    script.async = true
    document.body.appendChild(script)
  }, [])

  return (
    <main className="fullpage">
      <div>
        <h1 className="logo-title"><i className="bx bx-task"></i> Focus-U</h1>
      </div>

      <div className="signup">
        <h1 className="create-h1">Inicia sesión en tu cuenta</h1>

        <form id="form">
          <div className="form-floating mb-3" id="emailinput">
            <input type="email" className="form-control" id="email" placeholder="nombre@ejemplo.com" required />
            <label htmlFor="email">Correo electrónico</label>
          </div>

          <div className="form-floating" id="passinput">
            <input type="password" className="form-control" id="password" placeholder="Contraseña" required />
            <label htmlFor="password">Contraseña</label>
          </div>

          <div className="remember-forgot-div">
            <p className="remember-p">
              <label>
                <input type="checkbox" />&nbsp;Recordarme
              </label>
            </p>
            <a className="forgot-p" href="#">
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          <button className="submit-signup" type="submit">Iniciar sesión</button>
        </form>

        <div className="signin-link">
          <a href="/register">¿No tienes una cuenta? <b>Regístrate aquí</b></a>
        </div>
      </div>

      <div id="google_translate_element"></div>
    </main>
  )
}
