
let btn = document.querySelector("#fetch");
let img = document.querySelector("#img")

btn.addEventListener("click", fetchData)

async function fetchData(){
        
        let pokeName = document.getElementById("name").value.toLowerCase();

        let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokeName}`);

        let data = await response.json() ;

        let sprite = data.sprites.front_default;

        img.src = sprite;
}
