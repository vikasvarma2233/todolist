let cont = document.querySelector("#boxxx");
let add = document.querySelector("#added");
let txt = document.querySelector("#textt");



//  <button class="btn1">Edit</button>

let datacon = [ ];

const ad = ()=>{
   cont.innerHTML = "" 
datacon.filter((el,idx)=>{

    
      cont.innerHTML += `   <div class="content" id="cont">
                <div>
                      <h3>${el}</h3>
                </div>
               <div>
               
                <button class="btn2" onClick="del(${idx})">Delete</button>
                </div>
            </div>`

            
})
}

ad();

console.log(datacon)


add.addEventListener("click",()=>{


    let tt = txt.value;

    if(tt.trim() == "") return;
  datacon.push(tt);
   
  ad();

    txt.value = ""
})


let del = (dx)=>{

    datacon.splice(dx,1);
    ad();
}





