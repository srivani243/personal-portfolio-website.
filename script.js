

const text = [
    "Web Developer",
    "Java Programmer",
    "React.js Learner",
    "Frontend Developer"
];


let index = 0;
let char = 0;

const typing = document.getElementById("typing");


function type(){

    if(char < text[index].length){

        typing.textContent += text[index].charAt(char);
        char++;

        setTimeout(type,100);

    }

    else{

        setTimeout(erase,1500);

    }

}



function erase(){

    if(char > 0){

        typing.textContent =
        text[index].substring(0,char-1);

        char--;

        setTimeout(erase,50);

    }

    else{

        index++;

        if(index >= text.length){
            index = 0;
        }

        setTimeout(type,500);

    }

}


type();







document.querySelector("form")
.addEventListener("submit",function(e){

    e.preventDefault();

    alert(
    "Thank you! Your message has been sent successfully 😊"
    );

    this.reset();

});








const topBtn =
document.getElementById("topBtn");



window.addEventListener("scroll",()=>{


    if(window.scrollY > 300){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }


});



topBtn.onclick=function(){

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

};