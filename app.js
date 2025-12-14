
// lampa ------------------------------------------------------------------------>
const button = document.getElementById("btn");
button.setAttribute("class", "btn");
let yananIsiq= true;

const lampa =()=>{
    const lampaImage = document.getElementById("lampaImage");
    lampaImage.setAttribute("class", "lampa");

    if(yananIsiq){
        lampaImage.setAttribute("src", "./image/pic_bulboff.gif");
        button.innerText="YANDIR";
    }else{
        lampaImage.setAttribute("src", "./image/pic_bulbon.gif");
        button.innerText="SONDUR";
    }
};

lampa();

button.onclick=()=>{
    yananIsiq=!yananIsiq;
    lampa();
};






// colors----------------------------------------------------------------------->
const colors = [
  { name: "qirmizi", code: "red" },
  { name: "yasil", code: "green" },
  { name: "mavi", code: "blue" },
  { name: "sari", code: "yellow" },
  { name: "narinci", code: "orange" },
  { name: "benovseyi", code: "purple" },
  { name: "qara", code: "black" },
  { name: "boz", code: "gray" },
  { name: "çəhrayı", code: "pink" },
  { name: "qəhvəyi", code: "brown" },
  { name: "firuzəyi", code: "turquoise" },
  { name: "açıq mavi", code: "lightblue" },
  { name: "tünd mavi", code: "darkblue" },
  { name: "qızılı", code: "gold" },
  { name: "gümüşü", code: "silver" },
  { name: "şabalıdı", code: "maroon" },
  { name: "zeytun", code: "olive" },
  { name: "dəniz mavisi", code: "navy" },
];

const colorContainer=document.getElementById("colorContainer");

const showColors = ()=>{
    colorContainer.innerHTML="";
    colors.forEach((color)=>{
        colorContainer.innerHTML+=`<div 
        class="color" 
        style="background:${color.code}"
        onclick="setBodyBgColor('${color.code}')">   
        </div>`
    })
}
showColors();

const setBodyBgColor =(color)=>{
    const activeColor=document.body.style.backgroundColor;
    if(activeColor !== color){
        document.body.style.backgroundColor=color;
    }else{
        document.body.style.backgroundColor="white";
    }
}




// telefonlar ------------------------------------------------------------------->
const arr =[
    {id:0, name: "iphone", price:"100 azn", image: "./image/iphone.webp"},
    {id:1, name: "samsung", price:"200 azn", image: "./image/samsung.jpeg"},
    {id:2, name: "nokia", price:"300 azn", image: "./image/nokio.jpg"},
    {id:3, name: "huawei", price:"400 azn", image: "./image/huawei.jpeg"},
    {id:4, name: "oppo", price:"500 azn", image: "./image/oppo.png"},
];

const list = document.getElementById("list");
arr.forEach((tel)=>{
    list.innerHTML += `<div class="card">
    <img src="${tel.image}">
    <h3> Marka: ${tel.name} </h3>
    <p> Qiymet: ${tel.price} </p>
    </div>`
});




