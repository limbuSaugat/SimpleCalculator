//project to add, subtract using functions
const box1 = document.getElementById('box1');
const box2= document.getElementById('box2');

let toadd = document.getElementById('toadd');
let tosub = document.getElementById('tosub');
let tomul = document.getElementById('tomul');
let todivide = document.getElementById('todivide');

let mybut= document.getElementById('mybut');
let answer= document.getElementById('answer');
 

function solve(){  
     let temp1 =Number(box1.value); //access the value from input  
     let temp2 = Number(box2.value);
     let temp
    if(toadd.checked){
       
        temp = temp1 + temp2;
        console.log(temp);
       answer.textContent= temp;
        
    }
    else if(tosub.checked){
        temp = temp1 - temp2;
        console.log(temp);
        answer.textContent = temp;

    }
    else if(tomul.checked){
        temp = temp1 * temp2;
        answer.textContent = temp;
    }
    else if(todivide.checked){
        temp = temp1/temp2;
        answer.textContent = temp;
    }
 

}