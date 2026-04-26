import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      alert("Login realizado com sucesso!");
      navigate('/'); // Redireciona para a Home após o login
    } else {
      alert("Por favor, preencha todos os campos.");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center align-items-center min-vh-75">
        <div className="col-12 col-sm-10 col-md-6 col-lg-4">
          <h1 className="text-center text-success mb-5">🌿 Be Yourself Food</h1>
          <div className="card shadow-sm">
            <h2 className="m-4 mb-0 text-center">Entrar</h2>
            <div className="card-body p-4">
              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="E-mail" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <div className="input-group">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      className="form-control" 
                      placeholder="Senha" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button 
                      className="btn btn-outline-secondary" 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                    </button>
                  </div>
                </div>

                <button type="submit" className="btn btn-dark w-100 py-2 mt-3">Entrar</button>

                <div className="text-end mt-3">
                  <Link to="/cadastro" className="text-decoration-none text-secondary">Criar conta</Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}