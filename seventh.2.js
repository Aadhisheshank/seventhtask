let allProducts = [];
let cart = [];

// Fetch Products
async function fetchProducts() {

    let response = await fetch(
        "https://fakestoreapi.com/products/"
    );

    allProducts = await response.json();

    displayProducts(allProducts);
}

fetchProducts();


// Display Products
function displayProducts(products) {

    document.getElementById("products").innerHTML =
        products.map(product => `
            <div class="card">

                <img src="${product.image}">

                <h3>${product.title}</h3>

                <p>₹${product.price}</p>

                <p>${product.category}</p>

                <button
                    onclick="addToCart(${product.id})"
                >
                    Add To Cart
                </button>

            </div>
        `).join("");
}


// Add To Cart
function addToCart(id){

    let product =
        allProducts.find(p => p.id === id);

    cart.push(product);

    calculateTotal();
}


// Calculate Total
function calculateTotal(){

    let total = cart.reduce((sum,item)=>{
        return sum + item.price;
    },0);

    document.getElementById("cartTotal")
        .innerText =
        `Cart Total: ₹${total.toFixed(2)}`;
}


// Search Product
document
.getElementById("search")
.addEventListener("keyup", function(){

    let keyword =
        this.value.toLowerCase();

    let filteredProducts =
        allProducts.filter(product =>
            product.title
            .toLowerCase()
            .includes(keyword)
        );

    displayProducts(filteredProducts);
});


// Filter Category
document
.getElementById("category")
.addEventListener("change", function(){

    let category = this.value;

    if(category === "all"){
        displayProducts(allProducts);
        return;
    }

    let filteredProducts =
        allProducts.filter(product =>
            product.category === category
        );

    displayProducts(filteredProducts);
});


// Sort Price
function sortLowToHigh(){

    let sortedProducts =
        [...allProducts].sort(
            (a,b) => a.price - b.price
        );

    displayProducts(sortedProducts);
}