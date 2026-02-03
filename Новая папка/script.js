let cart = [];
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");

function addToCart(item){
  cart.push(item);
  cartCount.textContent = cart.length;
}

function openCart(){
  cartItems.innerHTML = "";
  cart.forEach(i=>{
    let li = document.createElement("li");
    li.textContent = i;
    cartItems.appendChild(li);
  });
  document.getElementById("cartModal").style.display="flex";
}

function closeCart(){
  document.getElementById("cartModal").style.display="none";
}

function checkout(){
  closeCart();
  document.getElementById("checkoutModal").style.display="flex";
}

function closeCheckout(){
  document.getElementById("checkoutModal").style.display="none";
}

