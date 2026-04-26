import React, { useState } from 'react';

export default function QuemSomos() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    let mensagensErro = [];
    const partesNome = nome.trim().split(/\s+/);

    if (nome.trim() === "") {
      mensagensErro.push("O campo 'Nome Completo' não pode estar em branco.");
    } else if (partesNome.length < 2) {
      mensagensErro.push("Por favor, insira seu nome e sobrenome.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      mensagensErro.push("Por favor, insira um e-mail válido.");
    }

    if (mensagem.trim() === "") {
      mensagensErro.push("O campo 'Mensagem' não pode estar em branco.");
    } else if (mensagem.length > 500) {
      mensagensErro.push(`A mensagem deve ter no máximo 500 caracteres. (Atual: ${mensagem.length})`);
    }

    if (mensagensErro.length > 0) {
      alert("Erros encontrados:\n\n" + mensagensErro.join("\n"));
    } else {
      alert("Mensagem enviada com sucesso!");
      setNome(''); setEmail(''); setAssunto(''); setMensagem(''); // Limpa o form
    }
  };

  return (
    <>
      <section className="container py-5">
        <h2 className="section-title text-center">🌱 Nossa História</h2>
        <div className="highlight">
          <p>
            A <strong>Be Yourself Food</strong> nasceu com o propósito de transformar o modo como nos relacionamos com a
            comida e o meio ambiente. Inspirada no conceito de <strong>UGLY FOODs</strong>, a iniciativa surgiu para combater o desperdício de
            alimentos e apoiar produtores que muitas vezes perdem parte de sua produção por motivos puramente estéticos.
          </p>
          <p>
            Acreditamos que cada alimento tem valor e que a verdadeira beleza está na natureza — não nas aparências impostas
            pelo mercado. Nosso trabalho conecta agricultores, consumidores e empresas comprometidas com o consumo consciente e a
            sustentabilidade.
          </p>
          <p className="mb-0">
            Mais do que um marketplace, somos um movimento por um mundo mais justo, acessível e verde.
          </p>
        </div>
      </section>

      <section className="container text-center py-5">
        <h2 className="section-title">🥦 Be Yourself, Food! 🥦</h2>
        <div className="ratio ratio-16x9 mx-auto" style={{ maxWidth: '800px', borderRadius: '8px', overflow: 'hidden' }}>
          <iframe 
            width="560" height="315" 
            src="https://www.youtube.com/embed/oz92p5UxKsc?si=RRQ2Ea_sjowJyAdK"
            title="YouTube video player" frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen>
          </iframe>
        </div>
      </section>

      <section style={{ backgroundColor: '#f1f8ec' }} className="py-5">
        <div className="container">
          <h2 className="section-title text-center">📩 Fale Conosco</h2>
          <p className="text-center mb-5">Tem dúvidas, sugestões ou quer fazer parte do nosso movimento? Envie sua mensagem!</p>

          <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-sm mx-auto" style={{ maxWidth: '600px' }}>
            <div className="mb-3">
              <label htmlFor="nome" className="form-label">Nome completo</label>
              <input type="text" className="form-control" id="nome" placeholder="Digite seu nome" required value={nome} onChange={(e) => setNome(e.target.value)} />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">E-mail</label>
              <input type="email" className="form-control" id="email" placeholder="exemplo@email.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="mb-3">
              <label htmlFor="assunto" className="form-label">Assunto</label>
              <select id="assunto" className="form-select" required value={assunto} onChange={(e) => setAssunto(e.target.value)}>
                <option value="" disabled>Selecione</option>
                <option value="duvida">Dúvida</option>
                <option value="sugestao">Sugestão</option>
                <option value="parceria">Parceria</option>
              </select>
            </div>
            <div className="mb-3">
              <label htmlFor="mensagem" className="form-label">Mensagem</label>
              <textarea id="mensagem" className="form-control" rows="4" placeholder="Escreva sua mensagem" required value={mensagem} onChange={(e) => setMensagem(e.target.value)}></textarea>
            </div>
            <div className="text-center mt-4">
              <button type="submit" className="btn btn-cta w-100">Enviar Mensagem</button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}