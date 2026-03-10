import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import '../auth.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  // MOCK Auth Function
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate auth delay...
    if (isLogin) {
      // If logging in, go straight to dashboard
      navigate('/dashboard');
    } else {
      // If signing up, go through onboarding
      navigate('/onboarding');
    }
  };

  return (
    <div className="auth-layout">
      {/* Left side visual (hidden on small screens) */}
      <div className="auth-visual">
        <div className="visual-content">
          <div className="nav-brand" style={{marginBottom: '4rem', fontSize: '1.5rem'}}>
            UNSAAC Simulator
          </div>
          <h2 className="visual-quote">
            "El simulador me ayudó a perder el miedo al examen real. Ingresé a Ingeniería de Sistemas a la primera."
          </h2>
          <div className="visual-author">
            <div className="author-avatar">MC</div>
            <div className="author-info">
              <h4>Mateo C.</h4>
              <p>Cachimbo 2025-I, Ing. Sistemas</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side form */}
      <div className="auth-form-container">
        <div className="auth-header">
          <h1>{isLogin ? 'Bienvenido de vuelta' : 'Crea tu cuenta'}</h1>
          <p className="text-muted">
            {isLogin 
              ? 'Ingresa tus credenciales para acceder a tu entrenamiento.' 
              : 'Únete a la plataforma de simulación oficial y asegura tu vacante.'}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label>Nombre Completo</label>
              <div className="input-icon-wrapper">
                <User size={18} className="input-icon" />
                <input type="text" className="form-input" placeholder="Juan Pérez" required={!isLogin} />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Correo Electrónico</label>
            <div className="input-icon-wrapper">
              <Mail size={18} className="input-icon" />
              <input type="email" className="form-input" placeholder="tu@correo.com" required />
            </div>
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <div className="input-icon-wrapper">
              <Lock size={18} className="input-icon" />
              <input type="password" className="form-input" placeholder="••••••••" required />
            </div>
          </div>

          <button type="submit" className="btn-auth">
            {isLogin ? 'Iniciar Sesión' : 'Comenzar Entrenamiento'} <ArrowRight size={18} />
          </button>
        </form>

        <div className="auth-switch">
          {isLogin ? (
            <p>¿No tienes cuenta? <button onClick={() => setIsLogin(false)}>Regístrate aquí</button></p>
          ) : (
            <p>¿Ya tienes cuenta? <button onClick={() => setIsLogin(true)}>Inicia sesión</button></p>
          )}
        </div>
      </div>
    </div>
  );
}
