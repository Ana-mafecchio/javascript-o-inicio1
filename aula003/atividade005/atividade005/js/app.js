// criar dois arrays, um com as fotos e o outro com o nome
// relacionar a foto com o nome e o numero
let nomes = ['Bulbassaur', 'Ivysaur', 'Venusaur', 'Charmander', 'Charmeleon', 'Charizard', 'Squirtle']
let fotos = [
    'https://wiki.pokexgames.com/images/6/66/1_-_Bulbasaur.gif',
    'https://wiki.pokexgames.com/images/1/13/2_-_Ivysaur.gif',
    'https://wiki.pokexgames.com/images/0/0a/3_-_Venusaur.gif',
    'https://wiki.pokexgames.com/images/a/ac/4_-Charmander.gif',
    'https://wiki.pokexgames.com/images/d/db/5_-_Charmeleon.gif',
    'https://wiki.pokexgames.com/images/6/6b/6_-_Charizard.gif',
    'https://wiki.pokexgames.com/images/c/ce/SquirtleG.gif'
]
 
let indice = 0
document.getElementById("pokemon_foto").src = fotos[indice]
document.getElementById("pokemon_nome").innerText = nomes[indice]
document.getElementById("pokemon_numero").innerText = indice+1

function fnPesquisarNumero(){
let pokemon_procurado = document.getElementById("pokemon_procurado").value
console.log("pesquisando......" + pokemon_procurado)
document.getElementById("pokemon_foto").src = fotos[pokemon_procurado - 1]
document.getElementById("pokemon_nome").innerText = nomes[pokemon_procurado - 1]
document.getElementById("pokemon_numero").innerText = pokemon_procurado
 }
function fnProximo(){
    if(indice < nomes.length -1)
    indice = indice +1
    document.getElementById("pokemon_foto").src = fotos[indice]
document.getElementById("pokemon_nome").innerText = nomes[indice]
document.getElementById("pokemon_numero").innerText = (indice+1)

}
function fnAnterior(){
if(indice >=  1)
 indice = indice - 1
    document.getElementById("pokemon_foto").src = fotos[indice]
    document.getElementById("pokemon_nome").innerText = nomes[indice]
    document.getElementById("pokemon_numero").innerText = (indice+1)

}