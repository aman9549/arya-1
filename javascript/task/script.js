 const element = document.body.style;
 const btn = document.getElementById('btn').style;

function theme(){

    if(element.backgroundColor == ""){
          element.backgroundColor = "black";
   element.color = "white"
   btn.border = "2px solid white"
    }else{
        element.backgroundColor = "";
        element.color = ""
    }
 

}