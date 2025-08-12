let URL = "https://catfact.ninja/fact?max_length=140";
let factPara = document.querySelector("#fact");
let button = document.querySelector("#fact-generator-button");

button.addEventListener("click", catFacts);


async function catFacts(){
    button.disabled = true;
    console.log("Getting Data");
    let response = await fetch(URL);
    console.log(response);
    let data = await response.json();
    factPara.innerText = data.fact;
    
    button.disabled = false;
};
