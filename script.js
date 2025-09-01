let btn1 = document.getElementById("mybutton1");
let btn2 = document.getElementById("mybutton2");
let btn3 = document.getElementById("mybutton3");
let copyDiv = document.querySelector(".copycode")

let rgb1 = "#000000"; 
let rgb2 = "#ffffff";


const hexvalue = () => {
    let myHexValue = "0123456789abcdef";
    let colors = "#";
    for(let i=0; i<6; i++){
        colors= colors + myHexValue[Math.floor(Math.random() * 16 )];
    }
    return colors;

}


const handleButton1 = () => {
     rgb1 = hexvalue();
    console.log(rgb1);
    btn1.innerHTML = rgb1;
    document.body.style.backgroundImage = 
    `linear-Gradient( to right top,${rgb1}, ${rgb2}`
    copyDiv.innerHTML =  `background-image: Linear-gradient( to right, ${rgb1} , ${rgb2})`

};

const handleButton2 = () => {
    rgb2 = hexvalue();
    console.log(rgb2);
    btn2.innerHTML = rgb2;
     document.body.style.backgroundImage = 
    `linear-Gradient( to right top,${rgb1}, ${rgb2})`
     copyDiv.innerHTML =  `background-image: Linear-gradient( to right, ${rgb1} , ${rgb2})`
};

btn1.addEventListener("click" , handleButton1);
btn2.addEventListener("click" , handleButton2); 
btn3.addEventListener("click", () => {
  let code = copyDiv.innerText;
  navigator.clipboard.writeText(code);
  alert(`You copied: ${code}`); 
});

window.onload = () => {
  rgb1 = hexvalue();
  rgb2 = hexvalue();
  btn1.innerHTML = rgb1;
  btn2.innerHTML = rgb2;
  document.body.style.backgroundImage =
    `linear-gradient(to right top, ${rgb1}, ${rgb2})`;
  copyDiv.innerHTML =
    `background-image: linear-gradient(to right, ${rgb1}, ${rgb2});`;
};