async function loadProducts() {

    try {

        let response = await fetch(
            "https://fakestoreapi.com/products/"
        );

        let products = await response.json();

        let productContainer =
            document.getElementById("products");

        productContainer.innerHTML = products
            .map(product => `
                <div class="card">
                    <img src="${product.image}" alt="${product.title}">
                    <h3>${product.title}</h3>
                    <p><strong>Price:</strong> $${product.price}</p>
                </div>
            `)
            .join("");

    } catch(error) {
        console.log("Error:", error);
    }
}

loadProducts();