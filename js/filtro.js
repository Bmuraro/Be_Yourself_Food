const filtroInput = document.getElementById('filtroProduto');
filtroInput.addEventListener('keyup', function() {
    const filtroTexto = this.value.toLowerCase();
    const cards = document.querySelectorAll('.vitrine .produto-card'); 
    cards.forEach(function(card) {
        const nomeProduto = card.querySelector('.produto-nome').textContent.toLowerCase();
        
        if (nomeProduto.includes(filtroTexto)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
});