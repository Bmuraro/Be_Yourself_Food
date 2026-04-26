import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <header className="hero hero-solid" role="banner" aria-label="Banner secundário">
        <div className="container">
          <div className="hero-inner text-center mx-auto">
            <h1>Transforme Desperdício em Oportunidade!</h1>
            <p className="lead text-white">
              Conectando produtores e consumidores conscientes para reduzir o desperdício e valorizar
              alimentos que a natureza fez diferentes, mas igualmente incríveis.
            </p>
            <div className="hero-buttons d-flex justify-content-center gap-3 flex-wrap">
              <Link to="/quem-somos" className="btn-outline-light text-decoration-none">Conheça nossa causa</Link>
              <Link to="/vitrine" className="btn-outline-light text-decoration-none">Ir para a vitrine</Link>
            </div>
          </div>
        </div>
      </header>

      <section className="container py-5">
        <h2 className="section-title text-center">🌱 Nossa Missão</h2>
        <p className="text-center fs-5 text-muted mb-3">
          Todos os dias, toneladas de frutas e verduras são descartadas apenas por não se encaixarem nos padrões estéticos
          do mercado. Podemos assim definir o conceito de <strong>UGLY FOODs</strong>, alimentos perfeitamente bons, nutritivos e
          saborosos — que acabam indo para o lixo pelo mero fato de não estarem dentro de padrões estéticos definidos como
          aceitáveis pela indústria.
        </p>

        <div className="highlight">
          <p className="mb-0 text-center">
            A <strong>Be Yourself Food</strong> nasceu para mudar essa realidade. Nossa plataforma conecta produtores rurais
            com consumidores e empresas dispostos a adotar um consumo mais consciente, acessível e sustentável.
            Aqui, valorizamos o que importa: <strong>qualidade, sabor e responsabilidade ambiental</strong>.
          </p>
        </div>
      </section>

      <section style={{ backgroundColor: '#f1f8ec' }} className="py-5">
        <div className="container">
          <h2 className="section-title text-center">🍎 Como funciona</h2>
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <ul className="fs-6 list-unstyled">
                <li className="mb-2">🌾 <strong>Produtores</strong> cadastram seus produtos "fora do padrão estético", mas próprios para consumo.</li>
                <li className="mb-2">🏪 <strong>Empresas e consumidores</strong> encontram esses produtos a preços mais acessíveis e compram diretamente pela plataforma.</li>
                <li>🔒 <strong>Transações seguras</strong> e um sistema de avaliação transparente garantem confiança e credibilidade para todos os envolvidos.</li>
              </ul>
              <p className="mt-3 text-center">
                Caso queiram, nossos clientes podem optar por receber <strong>sacolas surpresa</strong> com frutas e
                verduras selecionadas — unindo preço acessível, sabor e responsabilidade ambiental.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="section-title text-center">🌍 Por que escolher a Be Yourself Food</h2>
        <div className="row g-4 text-center">
          <div className="col-md-6 col-lg-4 benefit">
            <h5>🌿 Sustentabilidade</h5>
            <p>Reduzimos o desperdício e o impacto ambiental.</p>
          </div>
          <div className="col-md-6 col-lg-4 benefit">
            <h5>🤝 Valorização do produtor</h5>
            <p>Ajudamos pequenos e médios agricultores a aumentar sua renda.</p>
          </div>
          <div className="col-md-6 col-lg-4 benefit">
            <h5>💸 Economia real</h5>
            <p>Produtos de qualidade com preços até 30% mais baixos.</p>
          </div>
          <div className="col-md-6 col-lg-4 benefit">
            <h5>💬 Comunicação direta</h5>
            <p>Conexão entre produtor, empresa e consumidor.</p>
          </div>
          <div className="col-md-6 col-lg-4 benefit">
            <h5>🔒 Segurança</h5>
            <p>Plataforma protegida e transações confiáveis.</p>
          </div>
          <div className="col-md-6 col-lg-4 benefit">
            <h5>📈 Impacto mensurável</h5>
            <p>Métricas que mostram redução de desperdício e aumento de renda dos produtores.</p>
          </div>
        </div>
      </section>

      <section className="container my-5">
        <div className="cta-bar text-center">
          <h3 className="mb-3 text-success">💚 Compre com propósito</h3>
          <p className="mb-4">Cada compra na <strong>Be Yourself Food</strong> é um passo em direção a um mundo mais sustentável
            e com menos desperdício, cuidando do planeta e valorizando o agricultor.</p>
          <Link to="/cadastro" className="btn btn-cta">Cadastre-se Gratuitamente</Link>
        </div>
      </section>
    </>
  );
}