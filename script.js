let cart = [];

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    if (!cartItems || !cartCount || !cartTotal) return;

    cartItems.innerHTML = '';
    let total = 0;
    let totalItemsCount = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="color: #999; text-align: center; margin-top: 20px;">Корзина пока пуста</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            totalItemsCount += item.quantity;

            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <div class="cart-item-info">
                    <span class="cart-item-title">${item.name}</span>
                    <span class="cart-item-price">${item.price} ₽</span>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
                    <span class="qty-count">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
                </div>
                <div class="cart-item-total">${item.price * item.quantity} ₽</div>
            `;
            cartItems.appendChild(itemEl);
        });
    }

    cartCount.textContent = totalItemsCount;
    cartTotal.textContent = `Итого: ${total} ₽`;
}

function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    updateCart();
    updateProductCards();
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
    }
}

function checkout() {
    if (cart.length === 0) {
        alert('Корзина пуста! Добавьте товары.');
        return;
    }
    alert('Спасибо за заказ! (Это демо-версия стартапа, оплата не подключена).');
    cart = [];
    updateCart();
    updateProductCards();
    toggleCart();
}

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.add-to-cart');
    
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const name = button.getAttribute('data-name');
            const price = parseInt(button.getAttribute('data-price'));
            
            const existingItem = cart.find(item => item.name === name);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name, price, quantity: 1 });
            }
            
            updateCart();
            updateProductCards();
        });
    });

    updateCart();
});

function updateProductCards() {
    const buttons = document.querySelectorAll('.add-to-cart');
    
    buttons.forEach(button => {
        const name = button.getAttribute('data-name');
        const cartItem = cart.find(item => item.name === name);
        
        const productCard = button.closest('.product-card');
        let controls = productCard.querySelector('.quantity-controls');
        
        if (cartItem) {
            if (!controls) {
                controls = document.createElement('div');
                controls.className = 'quantity-controls';
                productCard.appendChild(controls);
            }
            controls.innerHTML = `
                <button class="qty-btn" onclick="changeQuantityByProduct('${name}', -1)">-</button>
                <span class="qty-count">${cartItem.quantity}</span>
                <button class="qty-btn" onclick="changeQuantityByProduct('${name}', 1)">+</button>
            `;
            button.style.display = 'none';
        } else {
            if (controls) {
                controls.remove();
            }
            button.style.display = 'inline-block';
            button.textContent = "В корзину";
        }
    });
}

window.changeQuantityByProduct = function(name, delta) {
    const index = cart.findIndex(item => item.name === name);
    if (index !== -1) {
        changeQuantity(index, delta);
    }
};