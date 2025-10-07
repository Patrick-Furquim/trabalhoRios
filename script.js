// Espera o conteúdo da página carregar
document.addEventListener('DOMContentLoaded', function() {
    
    // Seleciona todos os elementos que devem ter a animação
    const elementosAnimados = document.querySelectorAll('.fade-in');
    
    // Adiciona a classe 'visible' a cada um deles para ativar a transição CSS
    // O setTimeout garante que a transição não aconteça instantaneamente
    setTimeout(function() {
        elementosAnimados.forEach(function(el) {
            el.classList.add('visible');
        });
    }, 100); // Um pequeno atraso de 100 milissegundos

});