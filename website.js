let main=document.querySelector("main")
let cart=document.getElementById("cart")
let crossButton=document.getElementById("crossBtn")

main.addEventListener("click",(e)=>{
    if(e.target.id=="cartSymbol"){
       let result=cart.classList.toggle("nothing")
       if(result){
          cart.style.transform="translateY(0px)"
          cart.style.transitionDuration="1s"
          cart.style.transformStyle="linear"
       }
       else{
        cart.style.transform=" translateY(-120%)"
        cart.style.transitionDuration="1s"
        cart.style.transitionTimingFunction = "linear";
       }
    }
    //cart portion
    else if(e.target.innerText=="X"){
      console.log(e.target);
      cart.style.transform=" translateY(-117%)"
      cart.style.transitionDuration="1s"
       cart.style.transformStyle="linear"
    }
    else if(e.target.innerText=="+")
            number.innerHTML=Number(number.innerHTML)+1
   else if(e.target.innerHTML=="-"){
             if(Number(Number(number.innerHTML)>1)){
               number.innerHTML=Number(number.innerHTML)-1
             }
    }
    else if(e.target.innerHTML=='LOGIN' ||e.target.innerHTML=='SIGN UP'){
       window.location.href="login.html"
    }
   // add to cart
    else if(e.target.innerHTML=="add to cart"){
        // accesseing the properties of item 
         let parentContainer=e.target.closest(".d1")
        let itemImage=parentContainer.querySelector("img")
        let itemName=parentContainer.querySelector("figcaption")
        let itemPrice=parentContainer.querySelector("span")  
        
        // creating a parent div to pass details
      //    passing the all the detials of selected item to CART section
        let section=cart.querySelector("section")
        let cartDiv=document.createElement("div")
        section.append(cartDiv)
         //   Clone the image so original doesn't disappear
        let clonedImg = itemImage.cloneNode(true); // true for deep clone
        cartDiv.appendChild(clonedImg);
    }
})
