let productImg = document.getElementById("productImg")
let btn = document.getElementsByClassName("btn")

btn[0].onclick = function (){
    productImg.src="https://handcmediastorage.blob.core.windows.net/productimages/WE/WEPZT001-N01-134504-1400px-1820px.jpg"
    
    for (bt of btn){
        bt.classList.remove("active")
    }
    this.classList.add("active")

}


btn[1].onclick = function (){
    productImg.src="https://tse1.mm.bing.net/th/id/OIP.5iNL34YDsoexNlxAwJX2ZgHaJo?cb=12&w=1400&h=1820&rs=1&pid=ImgDetMain&o=7&rm=3"
  
    for (bt of btn){
        bt.classList.remove("active")
    }
    this.classList.add("active")

}


btn[2].onclick = function (){
    productImg.src="https://swettailor.com/cdn/shop/products/ST_0002_ST-6003W_WHITE_02.jpg?v=1671476481"
    
      for (bt of btn){
        bt.classList.remove("active")
    }
    this.classList.add("active")

}