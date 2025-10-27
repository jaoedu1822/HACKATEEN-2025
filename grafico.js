var barra1 = document.getElementById("carregada1")
var barra2 = document.getElementById("carregada2")
var temp = document.getElementById("temperatura")

function atualizar1()
{
    var valor = Math.floor(Math.random() * 101)

    barra1.style.width = valor + "%";
    porcentagem1.textContent = valor + "%";

if(valor >= 70)
{
    barra1.style.backgroundColor = "#5fd85c";
}

else if(valor > 35 && valor < 70)
{
    barra1.style.backgroundColor = "#ffde59";
}
else
{
    barra1.style.backgroundColor = "#e16060";
}
}


function atualizar2()
{
    var valor = Math.floor(Math.random() * 101)

    barra2.style.width = valor + "%";
    porcentagem2.textContent = valor + "%";

if(valor >= 70)
{
    barra2.style.backgroundColor = "#5fd85c";
}

else if(valor > 35 && valor < 70)
{
    barra2.style.backgroundColor = "#ffde59";
}
else
{
    barra2.style.backgroundColor = "#e16060";
}  
}

function atualizar3()
{
    var valor = Math.floor(Math.random() * 31) + 10;
    temperatura.textContent = valor + "°C";

if(valor >= 35)
{
    temp.style.color = "#be2626ff";
}

else if(valor < 35 && valor > 20)
{
    temp.style.color = "#000000ff";
}
else
{
    temp.style.color = "#31aeb3ff";
}  
}

atualizar1();
atualizar2();
atualizar3();
setInterval(atualizar1, 1500)
setInterval(atualizar2, 1500)
setInterval(atualizar3, 1500)