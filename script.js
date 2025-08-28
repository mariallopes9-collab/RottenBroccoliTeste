// criação JSON

var json1 = `{
    "id": 1,
    "imagem": "<img src='img/interestelar.jpg' width='300px'>",
    "nome": "Interestelar",
    "genero": "Sci-Fi",
    "classificacao": "16",
    "idioma": "Inglês",
    "nota": "73% 🥦",
    "link": "https://www.youtube.com/watch?v=UpGFBQOrZmQ",

    "id2": 2,
    "imagem2": "<img src='img/close.jpg' width='300px'>",
    "nome2": "Close",
    "genero2": "Romance, Drama",
    "classificacao2": "12",
    "idioma2": "Inglês",
    "nota2": "91% 🥦",
    "link2": "https://www.youtube.com/watch?v=dlNWImeXzsQ",

    "id3": 3,
    "imagem3": "<img src='img/corra.jpg' width='300px'>",
    "nome3": "Corra!",
    "genero3": "Terror, Suspense",
    "classificacao3": "14 - 16",
    "idioma3": "Inglês",
    "nota3": "98% 🥦",
    "link3": "https://www.youtube.com/watch?v=mDGV5UucTu8",

    "id4": 4,
    "imagem4": "<img src='img/us.jpg' width='300px'>",
    "nome4": "Us",
    "genero4": "Terror, Suspense",
    "classificacao4": "16",
    "idioma4": "Inglês",
    "nota4": "93% 🥦",
    "link4": "https://www.youtube.com/watch?v=hNCmb-4oXJA",

    "id5": 5,
    "imagem5": "<img src='img/ulimato.jpg' width='300px'>",
    "nome5": "Vingadores Ultimato",
    "genero5": "Ação, Sci-fi",
    "classificacao5": "12",
    "idioma5": "Inglês",
    "nota5": "94% 🥦",
    "link5": "https://www.youtube.com/watch?v=g6ng8iy-l0U"
}`;


//converter textp STRING para JSON
var dados1 = JSON.parse(json1)
console.log(dados1)

//criar variavel para o link 
var link1 = `<a href="${dados1.link}">Visite nosso Site</a>`

//front-end
function valor () {
    var identificador = document.getElementById('valordigitado').value

        if (identificador == dados1.id) {
    document.getElementById('imagem').innerHTML = dados1.imagem
    document.getElementById('nome').innerHTML = dados1.nome
    document.getElementById('genero').innerHTML = dados1.genero
    document.getElementById('classificacao').innerHTML = dados1.classificacao
    document.getElementById('idioma').innerHTML = dados1.idioma
    document.getElementById('nota').innerHTML = dados1.nota
    document.getElementById('link').innerHTML = dados1.link 
    }

        else if (identificador == dados1.id2) {
    document.getElementById('imagem').innerHTML = dados1.imagem2
    document.getElementById('nome').innerHTML = dados1.nome2
    document.getElementById('genero').innerHTML = dados1.genero2
    document.getElementById('classificacao').innerHTML = dados1.classificacao2
    document.getElementById('idioma').innerHTML = dados1.idioma2
    document.getElementById('nota').innerHTML = dados1.nota2
    document.getElementById('link').innerHTML = dados1.link2
    }

        else if (identificador == dados1.id3) {
    document.getElementById('imagem').innerHTML = dados1.imagem3
    document.getElementById('nome').innerHTML = dados1.nome3
    document.getElementById('genero').innerHTML = dados1.genero3
    document.getElementById('classificacao').innerHTML = dados1.classificacao3
    document.getElementById('idioma').innerHTML = dados1.idioma3
    document.getElementById('nota').innerHTML = dados1.nota3
    document.getElementById('link').innerHTML = dados1.link3
        
    }

        else if (identificador == dados1.id4) {
    document.getElementById('imagem').innerHTML = dados1.imagem4
    document.getElementById('nome').innerHTML = dados1.nome4
    document.getElementById('genero').innerHTML = dados1.genero4
    document.getElementById('classificacao').innerHTML = dados1.classificacao4
    document.getElementById('idioma').innerHTML = dados1.idioma4
    document.getElementById('nota').innerHTML = dados1.nota4
    document.getElementById('link').innerHTML = dados1.link4
    }

        else if (identificador == dados1.id5) {
    document.getElementById('imagem').innerHTML = dados1.imagem5
    document.getElementById('nome').innerHTML = dados1.nome5
    document.getElementById('genero').innerHTML = dados1.genero5
    document.getElementById('classificacao').innerHTML = dados1.classificacao5
    document.getElementById('idioma').innerHTML = dados1.idioma5
    document.getElementById('nota').innerHTML = dados1.nota5
    document.getElementById('link').innerHTML = dados1.link5
    

    } else {
        document.getElementById('erro').innerHTML = "Registro Inválido"
    }

}

console.log(dados1)