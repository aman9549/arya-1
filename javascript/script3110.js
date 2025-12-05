function change(){
    document.getElementById("img").src = "https://images.unsplash.com/photo-1761782623468-6374c2a887d1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
}


let elementspara = document.getElementsByClassName("para");



function app(){

    for(let i = 0 ; i <= elementspara.length -1 ; i++){

    elementspara[i].style.color =  "red";
    elementspara[i].innerText = "Aman";

}

}


