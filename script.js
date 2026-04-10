function mostrarNome() {
    let resposta = document.getElementById("dados").resposta.value;

    if(resposta.toLowerCase().trim() === "andressa"){
        document.getElementById("txt").innerHTML = "O resultado é: "
        document.getElementById("formResp").innerHTML = `Você é o amor da minha vida <3 
        <br> 
        <button class="botao-refresh" onclick="location.reload()">Voltar</button>`;
    }
    else {
        document.getElementById("txt").innerHTML = "O resultado é: "
        document.getElementById("formResp").innerHTML = `Você NÃO é o amor da minha vida
        <br> 
        <button class="botao-refresh" onclick="location.reload()">Voltar</button>`;
    }


    //estilo resposta ------------------->

    formResp.style.color = "#005b48";
    formResp.style.fontSize = "20pt";
    formResp.style.fontFamily = "Montserrat";
    formResp.style.fontWeight = "bold";
    formResp.style.margin = "10%";

    button.style.backgroundColor = "#005b48";

    //----------------------------------->
}