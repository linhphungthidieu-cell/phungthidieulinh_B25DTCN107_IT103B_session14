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
            <button class="delete-btn">Xóa</button>
        </div>
    `;
}

products.forEach(function (item) {
    productList.innerHTML += renderProduct(item);
});

productForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("product-name");
    const priceInput = document.getElementById("product-price");

    const nameValue = nameInput.value.trim();
    const priceValue = priceInput.value.trim();

    if (!nameValue || !priceValue) {
        alert("Vui lòng nhập đầy đủ tên và giá!");
        return;
    }

    const newItem = {
        id: products.length + 1,
        name: nameValue,
        price: priceValue
    };

    products.push(newItem);
    productList.innerHTML += renderProduct(newItem);

    nameInput.value = "";
    priceInput.value = "";
});

productList.addEventListener("click", function (event) {
    if (!event.target.classList.contains("delete-btn")) return;

    if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
        event.target.closest(".product").remove();
    }
});