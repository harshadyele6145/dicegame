let n = Math.floor(Math.random() * 6) + 1;

let randomdiceimage = "dice" + n + ".png";
let randomsource1 = "./images/" + randomdiceimage;
let image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src", randomsource1);
let p = Math.floor(Math.random() * 6) + 1;
let randomdiceimage2 = "dice" + p + ".png";
let randomsource2 = "./images/" + randomdiceimage2;
let image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src", randomsource2);

if(n>p){
    document.querySelector("h1").innerHTML="🚩 Play 1 Wins!";
}else if(p>n){
        document.querySelector("h1").innerHTML="🚩 Play 2 Wins!";


}else{
            document.querySelector("h1").innerHTML="D R A W!!!!";


}

//console.log(n + "  " + p);
