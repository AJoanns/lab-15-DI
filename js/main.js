

document.getElementById('form-contacto').addEventListener('submit', function(e){
    e.preventDefault();
    const nombre     = document.getElementById('nombre').value.trim();
    const respuesta  = document.getElementById('respuesta-form');
    
    respuesta.textContent = `Gracias, ${nombre}! Tu respuesta ha sido registrada.`;
    this.reset();
})