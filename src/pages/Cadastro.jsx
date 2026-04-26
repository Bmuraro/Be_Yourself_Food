import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Cadastro() {
  const [tipoConta, setTipoConta] = useState('');
  const [formData, setFormData] = useState({
    name: '', email: '', cpf: '', cnpjFornecedor: '', companyName: '', cnpjEmpresa: '', tradeName: '', password: '', confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleCpfMask = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length <= 11) {
      value = value.replace(/(\d{3})(\d)/, "$1.$2");
      value = value.replace(/(\d{3})(\d)/, "$1.$2");
      value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    }
    setFormData({ ...formData, cpf: value });
  };

  const handleCnpjMask = (id, e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length <= 14) {
      value = value.replace(/(\d{2})(\d)/, "$1.$2");
      value = value.replace(/(\d{3})(\d)/, "$1.$2");
      value = value.replace(/(\d{3})(\d)/, "$1/$2");
      value = value.replace(/(\d{4})(\d{1,2})$/, "$1-$2");
    }
    setFormData({ ...formData, [id]: value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("As senhas não coincidem!");
      return;
    }
    if (!terms) {
      alert("Você precisa aceitar os termos e condições.");
      return;
    }
    alert("Cadastro realizado com sucesso!");
    navigate('/login');
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center align-items-center min-vh-75">
        <div className="col-12 col-sm-10 col-md-6 col-lg-5">
          <h1 className="text-center text-success mb-4">🌿 Be Yourself Food</h1>
          <div className="card shadow-sm">
            <h2 className="m-4 mb-0 text-center">Cadastrar-se</h2>
            <div className="card-body p-4">
              <form onSubmit={handleRegister}>
                
                <div className="mb-3">
                  <select className="form-select" value={tipoConta} onChange={(e) => setTipoConta(e.target.value)} required>
                    <option value="" disabled>Selecione o tipo de conta</option>
                    <option value="cliente">Cliente (Pessoa Física)</option>
                    <option value="fornecedor">Produtor/Fornecedor</option>
                    <option value="empresa">Empresa (B2B)</option>
                  </select>
                </div>

                <div className="mb-3"><input type="text" className="form-control" id="name" placeholder="Nome completo" required value={formData.name} onChange={handleInputChange} /></div>
                <div className="mb-3"><input type="email" className="form-control" id="email" placeholder="E-mail" required value={formData.email} onChange={handleInputChange} /></div>

                {/* Renderização Condicional baseada na seleção */}
                {tipoConta === 'cliente' && (
                  <div className="mb-3"><input type="text" className="form-control" id="cpf" placeholder="CPF" maxLength="14" required value={formData.cpf} onChange={handleCpfMask} /></div>
                )}

                {tipoConta === 'fornecedor' && (
                  <>
                    <div className="mb-3"><input type="text" className="form-control" id="cnpjFornecedor" placeholder="CNPJ" maxLength="18" required value={formData.cnpjFornecedor} onChange={(e) => handleCnpjMask('cnpjFornecedor', e)} /></div>
                    <div className="mb-3"><input type="text" className="form-control" id="companyName" placeholder="Nome da Fazenda/Empresa" required value={formData.companyName} onChange={handleInputChange} /></div>
                  </>
                )}

                {tipoConta === 'empresa' && (
                  <>
                    <div className="mb-3"><input type="text" className="form-control" id="cnpjEmpresa" placeholder="CNPJ" maxLength="18" required value={formData.cnpjEmpresa} onChange={(e) => handleCnpjMask('cnpjEmpresa', e)} /></div>
                    <div className="mb-3"><input type="text" className="form-control" id="tradeName" placeholder="Razão social" required value={formData.tradeName} onChange={handleInputChange} /></div>
                  </>
                )}

                <div className="mb-3">
                  <div className="input-group">
                    <input type={showPassword ? "text" : "password"} className="form-control" id="password" placeholder="Senha" required value={formData.password} onChange={handleInputChange} />
                    <button className="btn btn-outline-secondary" type="button" onClick={() => setShowPassword(!showPassword)}>
                      <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                    </button>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="input-group">
                    <input type={showConfirmPassword ? "text" : "password"} className="form-control" id="confirmPassword" placeholder="Confirmar senha" required value={formData.confirmPassword} onChange={handleInputChange} />
                    <button className="btn btn-outline-secondary" type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                      <i className={`bi ${showConfirmPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                    </button>
                  </div>
                </div>

                <div className="form-check mb-3">
                  <input className="form-check-input" type="checkbox" id="terms" required checked={terms} onChange={(e) => setTerms(e.target.checked)} />
                  <label className="form-check-label" htmlFor="terms">Aceito os termos e condições</label>
                </div>

                <button type="submit" className="btn btn-dark w-100 py-2 mt-2">Cadastrar</button>

                <div className="text-center mt-3">
                  <Link to="/login" className="text-decoration-none text-secondary">Já tem conta? Faça login</Link>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}