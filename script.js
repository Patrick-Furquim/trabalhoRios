// Espera o conteúdo da página carregar
document.addEventListener('DOMContentLoaded', function() {
    const elementosAnimados = document.querySelectorAll('.fade-in');
    setTimeout(function() {
        elementosAnimados.forEach(function(el) {
            el.classList.add('visible');
        });
    }, 100);    
});