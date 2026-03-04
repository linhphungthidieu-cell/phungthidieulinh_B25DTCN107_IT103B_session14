const productList = document.getElementById("product-list");
const productForm = document.getElementById("product-form");

const products = [
    { id: 1, name: "Bánh Chưng", price: 150000 },
    { id: 2, name: "Giò Lụa", price: 180000 },
    { id: 3, name: "Cành Đào", price: 500000 },
    { id: 4, name: "Mứt Tết", price: 120000 },
    { id: 5, name: "Bao Lì Xì", price: 25000 },
    { id: 6, name: "Dưa Hấu Tết", price: 80000 }
];

function renderProduct(item) {
    return `
        <div class="product">
            <h3>${item.name}</h3>
            <p>Giá tiền: ${item.price} VND</p>
        </div>
    `;
}

for (let index = 0; index < products.length; index++) {
    productList.innerHTML += renderProduct(products[index]);
}

productForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("product-name");
    const priceInput = document.getElementById("product-price");

    const name = nameInput.value.trim();
    const price = priceInput.value.trim();

    if (!name || !price) {
        alert("Vui lòng nhập đầy đủ tên và giá!");
        return;
    }

    const newProduct = {
        id: products.length + 1,
        name: name,
        price: price
    };

    products.push(newProduct);
    productList.innerHTML += renderProduct(newProduct);

    nameInput.value = "";
    priceInput.value = "";
});