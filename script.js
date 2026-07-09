/*=====================================================
    MENÚ DIGITAL
    Gorditacos
======================================================*/

const home = document.getElementById("home");
const loader = document.getElementById("loader");

const pages = document.querySelectorAll(".menu-page");

let currentPage = null;

/*=========================================
    CARGA INICIAL
=========================================*/

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        },500);

    },800);

});

/*=========================================
    PRECARGAR IMÁGENES
=========================================*/

const images = [

    "img/menu-gorditacos.png",
    "img/menu-blanquillos.png",
    "img/menu-bigburrito.png",
    "img/menu-habbibi.png",
    "img/menu-promociones.png",
    "img/menu-bebidas.png"

];

images.forEach(src=>{

    const img = new Image();

    img.src = src;

});

/*=========================================
    ABRIR MENÚ
=========================================*/

function abrirMenu(id){

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    home.style.display="none";

    const page=document.getElementById(id);

    page.classList.add("active");

    currentPage=id;

    document.body.style.overflow="hidden";

    page.scrollTop=0;

    history.pushState(
        {menu:id},
        "",
        "#"+id
    );

}

/*=========================================
    VOLVER AL INICIO
=========================================*/

function volverInicio(){

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    home.style.display="block";

    document.body.style.overflow="auto";

    currentPage=null;

    if(location.hash!=""){

        history.pushState(
            {},
            "",
            location.pathname
        );

    }

}

/*=========================================
    BOTÓN ATRÁS DEL NAVEGADOR
=========================================*/

window.onpopstate=function(){

    if(currentPage!==null){

        volverInicio();

    }

}

/*=========================================
    TECLA ESC
=========================================*/

document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

        volverInicio();

    }

});

/*=========================================
    DOBLE CLIC PARA ZOOM
=========================================*/

document.querySelectorAll(".menuImage").forEach(img=>{

    let zoom=false;

    img.addEventListener("dblclick",()=>{

        if(!zoom){

            img.style.transform="scale(2)";
            img.style.cursor="zoom-out";
            zoom=true;

        }else{

            img.style.transform="scale(1)";
            img.style.cursor="zoom-in";
            zoom=false;

        }

    });

});

/*=========================================
    ANIMACIÓN TARJETAS
=========================================*/

document.querySelectorAll(".card").forEach((card,index)=>{

    card.style.animationDelay=(index*0.08)+"s";

});

/*=========================================
    EFECTO HOVER
=========================================*/

document.querySelectorAll(".card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transition=".3s";

    });

});

/*=========================================
    SCROLL ARRIBA AL ABRIR
=========================================*/

pages.forEach(page=>{

    page.addEventListener("transitionend",()=>{

        page.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

});

/*=========================================
    TOQUE EN MÓVIL
=========================================*/

document.querySelectorAll(".card").forEach(card=>{

    card.addEventListener("touchstart",()=>{

        card.style.transform="scale(.97)";

    });

    card.addEventListener("touchend",()=>{

        card.style.transform="scale(1)";

    });

});

/*=========================================
    DESHABILITAR ARRASTRE DE IMÁGENES
=========================================*/

document.querySelectorAll("img").forEach(img=>{

    img.setAttribute("draggable","false");

});

/*=========================================
    MENSAJE EN CONSOLA
=========================================*/

console.log("%cMENÚ DIGITAL",
"font-size:24px;font-weight:bold;color:#F59E0B");

console.log("Proyecto listo.");
