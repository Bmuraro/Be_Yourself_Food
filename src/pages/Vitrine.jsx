import React, { useState } from 'react';

// Dados dos produtos com a regra de pesoMedioKg
const produtosIniciais = [
  { id: 1, nome: 'Abóbora', preco: 5.00, imagem: 'img/abobora_1.png', pesoMedioKg: 2.00 },
  { id: 2, nome: 'Batata', preco: 3.25, imagem: 'img/batata_1.png', pesoMedioKg: 0.15 },
  { id: 3, nome: 'Beringela', preco: 3.40, imagem: 'img/beringela_1.png', pesoMedioKg: 0.25 },
  { id: 4, nome: 'Tomate', preco: 4.59, imagem: 'img/tomate_2.png', pesoMedioKg: 0.12 },
  { id: 5, nome: 'Beterraba', preco: 3.59, imagem: 'img/beterraba_2.png', pesoMedioKg: 0.15 },
  { id: 6, nome: 'Inhame', preco: 2.59, imagem: 'img/inhame_1.png', pesoMedioKg: 0.20 },
  { id: 7, nome: 'Brócolis', preco: 2.99, imagem: 'img/brocolis_1.png', pesoMedioKg: 0.30 },
  { id: 8, nome: 'Cenoura', preco: 1.99, imagem: 'img/cenoura_2.png', pesoMedioKg: 0.10 },
  { id: 9, nome: 'Quiabo', preco: 2.10, imagem: 'img/quiabo_1.png', pesoMedioKg: 0.02 }
];

export default function Vitrine() {
  // Estados da Vitrine e Carrinho
  const [carrinho, setCarrinho] = useState([]);
  const [busca, setBusca] = useState('');

  // Estados do Menu Lateral de Checkout (Offcanvas)
  const [checkoutAberto, setCheckoutAberto] = useState(false);
  const [metodoPagamento, setMetodoPagamento] = useState('cartao');
  const [processando, setProcessando] = useState(false);
  const [pagamentoAprovado, setPagamentoAprovado] = useState(false);

  // --- Funções do Carrinho ---
  const adicionarAoCarrinho = (produto, tipo) => {
    const idUnico = `${produto.id}-${tipo}`;
    const itemExistente = carrinho.find(item => item.idUnico === idUnico);
    const incremento = tipo === 'Atacado' ? 10 : 1;

    if (itemExistente) {
      setCarrinho(carrinho.map(item => 
        item.idUnico === idUnico 
          ? { ...item, quantidade: item.quantidade + incremento } 
          : item
      ));
    } else {
      setCarrinho([...carrinho, { ...produto, idUnico, tipo, quantidade: incremento }]);
    }
  };

  const removerDoCarrinho = (idUnico) => {
    const itemAtual = carrinho.find(item => item.idUnico === idUnico);
    if (!itemAtual) return;
    const decremento = itemAtual.tipo === 'Atacado' ? 10 : 1;

    setCarrinho(carrinho.map(item => 
      item.idUnico === idUnico 
        ? { ...item, quantidade: item.quantidade - decremento } 
        : item
    ).filter(item => item.quantidade > 0)); 
  };

  const produtosFiltrados = produtosIniciais.filter(produto =>
    produto.nome.toLowerCase().includes(busca.toLowerCase())
  );

  const valorTotal = carrinho.reduce((total, item) => {
    return total + (item.quantidade * item.pesoMedioKg * item.preco);
  }, 0);

  const formatarPeso = (pesoKg) => {
    if (pesoKg < 1) return `${Math.round(pesoKg * 1000)}g`;
    return `${pesoKg.toFixed(2).replace('.', ',')}kg`;
  };

  // --- Funções do Checkout ---
  const fecharCheckout = () => {
    setCheckoutAberto(false);
    // Aguarda a animação fechar para resetar os estados do pagamento
    setTimeout(() => {
      setPagamentoAprovado(false);
      setMetodoPagamento('cartao');
    }, 300);
  };

  const processarPagamento = (e) => {
    e.preventDefault();
    setProcessando(true);

    // Simula 2 segundos de comunicação com o banco
    setTimeout(() => {
      setProcessando(false);
      setPagamentoAprovado(true);
      setCarrinho([]); // Esvazia o carrinho após aprovação
    }, 2000);
  };

  // --- Renderização do Card Unificado ---
  const renderProdutoCard = (produto) => (
    <div className="produto-card h-100" key={produto.id}>
      <img src={produto.imagem} alt={produto.nome} className="produto-imagem" />
      <h3 className="produto-nome">{produto.nome}</h3>
      <p className="produto-preco mb-1">R$ {produto.preco.toFixed(2).replace('.', ',')}/Kg</p>
      <small className="text-muted d-block mb-3">Aprox. {formatarPeso(produto.pesoMedioKg)} / unidade</small>
      <div className="botoes-container">
        <button className="produto-botao" onClick={() => adicionarAoCarrinho(produto, 'Varejo')} style={{ cursor: 'pointer' }}>Varejo</button>
        <button className="produto-botao" onClick={() => adicionarAoCarrinho(produto, 'Atacado')} style={{ cursor: 'pointer' }}>Atacado</button>
      </div>
    </div>
  );

  return (
    <>
      <div className="container mt-4">
        {/* --- CARROSSEL --- */}
        <section className="my-5">
          <h2 className="section-title">Promoções da Semana</h2>
          <div id="carrosselProdutos" className="carousel slide carousel-dark" data-bs-ride="carousel" data-bs-interval="4000">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="row">
                  <div className="col-12 col-md-4 mb-3">{renderProdutoCard(produtosIniciais[0])}</div>
                  <div className="col-12 col-md-4 mb-3 d-none d-md-block">{renderProdutoCard(produtosIniciais[1])}</div>
                  <div className="col-12 col-md-4 mb-3 d-none d-md-block">{renderProdutoCard(produtosIniciais[2])}</div>
                </div>
              </div>
              <div className="carousel-item">
                <div className="row">
                  <div className="col-12 col-md-4 mb-3">{renderProdutoCard(produtosIniciais[3])}</div>
                  <div className="col-12 col-md-4 mb-3 d-none d-md-block">{renderProdutoCard(produtosIniciais[4])}</div>
                  <div className="col-12 col-md-4 mb-3 d-none d-md-block">{renderProdutoCard(produtosIniciais[6])}</div>
                </div>
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carrosselProdutos" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Anterior</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carrosselProdutos" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Próximo</span>
            </button>
          </div>
        </section>

        {/* --- BUSCA E VITRINE --- */}
        <div className="mb-4 d-flex justify-content-center">
          <div className="w-100" style={{ maxWidth: '600px' }}>
            <label className="form-label fs-5">Buscar Produtos:</label>
            <input type="text" className="form-control" placeholder="Digite o nome do produto..." value={busca} onChange={(e) => setBusca(e.target.value)} />
          </div>
        </div>

        <div className="row mb-5">
          <div className="col-md-8">
            <h2 className="section-title">Vitrine Completa</h2>
            <div className="vitrine" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
              {produtosFiltrados.length > 0 ? produtosFiltrados.map(renderProdutoCard) : <p className="text-center w-100 text-muted mt-4">Nenhum produto encontrado com esse nome.</p>}
            </div>
          </div>

          {/* --- CARRINHO LATERAL --- */}
          <div className="col-md-4 mt-4 mt-md-0">
            <div className="card shadow-sm position-sticky" style={{ top: '100px' }}>
              <div className="card-header bg-success text-white">
                <h4 className="mb-0 fs-5">🛒 Seu Carrinho</h4>
              </div>
              <div className="card-body">
                {carrinho.length === 0 ? (
                  <p className="text-muted text-center mb-0 py-3">O carrinho está vazio.</p>
                ) : (
                  <ul className="list-group list-group-flush mb-3">
                    {carrinho.map((item) => {
                      const pesoEstimado = item.quantidade * item.pesoMedioKg;
                      const valorItem = pesoEstimado * item.preco;
                      return (
                        <li key={item.idUnico} className="list-group-item d-flex justify-content-between align-items-center px-0">
                          <div>
                            <h6 className="my-0">{item.nome} <span className={`badge ms-2 ${item.tipo === 'Atacado' ? 'bg-warning text-dark' : 'bg-success'}`}>{item.tipo}</span></h6>
                            <small className="text-muted">Aprox. {formatarPeso(pesoEstimado)}</small>
                          </div>
                          <div className="d-flex flex-column align-items-end">
                            <span className="text-success fw-bold mb-1">R$ {valorItem.toFixed(2).replace('.', ',')}</span>
                            <div className="d-flex align-items-center gap-2">
                              <button className="btn btn-sm btn-outline-danger px-2 py-0" onClick={() => removerDoCarrinho(item.idUnico)}>-</button>
                              <span className="fw-bold fs-6">{item.quantidade} un</span>
                              <button className="btn btn-sm btn-outline-success px-2 py-0" onClick={() => adicionarAoCarrinho({id: item.id, nome: item.nome, preco: item.preco, pesoMedioKg: item.pesoMedioKg}, item.tipo)}>+</button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <hr />
                <div className="d-flex justify-content-between mb-3">
                  <span className="fw-bold">Total Estimado:</span>
                  <span className="fw-bold text-success fs-5">R$ {valorTotal.toFixed(2).replace('.', ',')}</span>
                </div>
                {/* BOTÃO QUE ABRE O MENU LATERAL DE CHECKOUT */}
                <button 
                  className="btn btn-dark w-100 py-2" 
                  disabled={carrinho.length === 0}
                  onClick={() => setCheckoutAberto(true)}
                >
                  Finalizar Compra
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* MENU LATERAL DE CHECKOUT (OFFCANVAS)      */}
      {/* ========================================= */}
      
      {/* Fundo escuro que bloqueia a tela atrás */}
      {checkoutAberto && <div className="offcanvas-backdrop fade show" onClick={fecharCheckout} style={{ zIndex: 1040 }}></div>}

      <div 
        className={`offcanvas offcanvas-end ${checkoutAberto ? 'show' : ''}`} 
        tabIndex="-1" 
        style={{ visibility: checkoutAberto ? 'visible' : 'hidden', zIndex: 1045, width: '400px' }}
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title fw-bold text-success">
            <i className="bi bi-bag-check-fill me-2"></i> 
            Finalizar Compra
          </h5>
          <button type="button" className="btn-close" onClick={fecharCheckout}></button>
        </div>
        
        <div className="offcanvas-body">
          {pagamentoAprovado ? (
            // --- TELA DE SUCESSO ---
            <div className="text-center py-5">
              <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '4rem' }}></i>
              <h3 className="mt-3 fw-bold">Pagamento Aprovado!</h3>
              <p className="text-muted">Seu pedido foi confirmado e os produtores já foram notificados.</p>
              
              <div className="p-3 rounded text-start mt-4" style={{ backgroundColor: '#e9f7df', borderLeft: '4px solid #81c784' }}>
                <p className="mb-0 text-dark small">
                  <strong>🌱 Impacto Gerado:</strong><br/>
                  Obrigado! Com este pedido, você evitou o desperdício de alimentos nutritivos e apoiou a economia local.
                </p>
              </div>
              
              <button className="btn btn-outline-success w-100 mt-4 py-2" onClick={fecharCheckout}>
                Voltar à Vitrine
              </button>
            </div>
          ) : (
            // --- TELA DE PAGAMENTO ---
            <>
              <div className="bg-light p-3 rounded mb-4 text-center">
                <span className="text-muted d-block mb-1">Valor a pagar:</span>
                <h3 className="text-success mb-0 fw-bold">R$ {valorTotal.toFixed(2).replace('.', ',')}</h3>
              </div>

              <h6 className="mb-3 fw-bold">Método de Pagamento</h6>
              <div className="d-flex gap-2 mb-4">
                <button 
                  type="button" 
                  className={`btn flex-grow-1 ${metodoPagamento === 'cartao' ? 'btn-success' : 'btn-outline-secondary'}`}
                  onClick={() => setMetodoPagamento('cartao')}
                >
                  <i className="bi bi-credit-card d-block mb-1 fs-5"></i> Cartão
                </button>
                <button 
                  type="button" 
                  className={`btn flex-grow-1 ${metodoPagamento === 'pix' ? 'btn-success' : 'btn-outline-secondary'}`}
                  onClick={() => setMetodoPagamento('pix')}
                >
                  <i className="bi bi-qr-code-scan d-block mb-1 fs-5"></i> Pix
                </button>
              </div>

              <form onSubmit={processarPagamento}>
                {metodoPagamento === 'cartao' && (
                  <div className="cartao-form">
                    <div className="mb-3">
                      <label className="form-label small text-muted mb-1">Número do Cartão</label>
                      <input type="text" className="form-control" placeholder="0000 0000 0000 0000" maxLength="19" required />
                    </div>
                    <div className="mb-3">
                      <label className="form-label small text-muted mb-1">Nome Impresso no Cartão</label>
                      <input type="text" className="form-control" placeholder="EX: JOAO S SILVA" required />
                    </div>
                    <div className="row">
                      <div className="col-6 mb-3">
                        <label className="form-label small text-muted mb-1">Validade</label>
                        <input type="text" className="form-control" placeholder="MM/AA" maxLength="5" required />
                      </div>
                      <div className="col-6 mb-3">
                        <label className="form-label small text-muted mb-1">CVV</label>
                        <input type="password" className="form-control" placeholder="123" maxLength="3" required />
                      </div>
                    </div>
                  </div>
                )}

                {metodoPagamento === 'pix' && (
                  <div className="pix-form text-center p-4 border rounded mb-4 bg-white shadow-sm">
                    <i className="bi bi-qr-code mb-2 d-block" style={{ fontSize: '5rem', color: '#198754' }}></i>
                    <p className="small text-muted mb-3">Escaneie o código com o app do seu banco</p>
                    <button className="btn btn-sm btn-outline-success w-100" type="button" onClick={() => alert('Código Copiado!')}>
                      <i className="bi bi-files me-1"></i> Copiar Código Pix
                    </button>
                  </div>
                )}

                <button 
                  type="submit" 
                  className="btn btn-dark w-100 py-3 mt-2 fw-bold"
                  disabled={processando}
                >
                  {processando ? (
                    <><span className="spinner-border spinner-border-sm me-2"></span> Processando...</>
                  ) : (
                    'Confirmar Pagamento'
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  );
}