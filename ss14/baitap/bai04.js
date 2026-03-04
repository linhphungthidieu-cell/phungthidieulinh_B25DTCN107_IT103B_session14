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

function createProductHTML(data) {
    return `
        <div class="product">
            <h3>${data.name}</h3>
            <p class="price-display">Giá tiền: ${data.price} VND</p>
            <button class="edit-price-btn">Sửa giá</button>
            <button class="delete-btn">Xóa</button>
        </div>
    `;
}

function renderInitialProducts() {
    products.forEach(item => {
        productList.insertAdjacentHTML("beforeend", createProductHTML(item));
    });
}

renderInitialProducts();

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
    productList.insertAdjacentHTML("beforeend", createProductHTML(newProduct));

    nameInput.value = "";
    priceInput.value = "";
});

productList.addEventListener("click", function (event) {
    const target = event.target;

    if (target.classList.contains("delete-btn")) {
        if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
            target.closest(".product").remove();
        }
    }

    if (target.classList.contains("edit-price-btn")) {
        const newPrice = prompt("Nhập giá mới (VND):");

        if (newPrice && newPrice.trim() !== "") {
            const container = target.closest(".product");
            const priceTag = container.querySelector(".price-display");
            priceTag.textContent = `Giá tiền: ${newPrice} VND`;
        }
    }
});