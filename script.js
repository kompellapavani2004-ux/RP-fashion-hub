let wishlist = [];
let cart = [];
let prices = {

    "Classic T-Shirt": 19.99,

    "Blue Denim Jeans": 39.99,

    "Men Kurta": 49.99,

    "Winter Jacket": 59.99

};

function updateWishlistCount(){

    let count = document.getElementById("wishlistCount");

    if(count){
        count.innerHTML = wishlist.length;
    }

}


function addToWishlist(product){

    wishlist.push(product);

    displayWishlist();

    updateWishlistCount();

    alert(product + " added to Wishlist ❤️");

}



function displayWishlist(){

    let wishlistItems = document.getElementById("wishlistItems");


    if(wishlistItems){

        wishlistItems.innerHTML = "";


        wishlist.forEach(function(item){

            let p = document.createElement("p");

            p.innerHTML = "❤️ " + item;

            wishlistItems.appendChild(p);

        });

    }

}



function addToCart(product){

    cart.push(product);

    displayCart();

    alert(product + " added to Cart 🛒");

}



function displayCart(){

    let cartItems = document.getElementById("cartItems");


    if(cartItems){

        cartItems.innerHTML = "";


        cart.forEach(function(item){

            let p = document.createElement("p");

            p.innerHTML = "🛒 " + item;

            cartItems.appendChild(p);

        });

    }


    let total = document.getElementById("cartTotal");

    if(total){

        total.innerHTML = "Total Items: " + cart.length;

    }

}



function clearCart(){

    cart = [];

    displayCart();

}


updateWishlistCount();ss
function increaseQty(product){

    cart[product]++;

    displayCart();

}



function decreaseQty(product){


    cart[product]--;


    if(cart[product] <= 0){

        delete cart[product];

    }


    displayCart();

}