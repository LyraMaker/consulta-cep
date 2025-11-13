var consultar, cep

consultar = document.querySelector('#butao')
cep = document.querySelector('#txtCep')
resultado = document.querySelector('#resultado')

consultar.addEventListener('click', function (event) {
    event.preventDefault() //Cancela o evento padrão do elemento 
    let valorCep = cep.value
    /*
            titulo = document.createElement('h1')
            texto = document.createTextNode(valorCep)
    
            resultado.appendChild(texto)
    */

    resultado.innerHTML = `<h1>${valorCep}</h1>`




})