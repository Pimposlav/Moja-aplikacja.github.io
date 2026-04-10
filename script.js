const products = [
    { id: 1, name: "Myszka Bezprzewodowa", price: 49.99 },
    { id: 2, name: "Klawiatura Mechaniczna", price: 149.00 },
    { id: 3, name: "Słuchawki", price: 249.50 },
    { id: 4, name: "Podkładka XXL", price: 59.00 },
    { id: 5, name: "Hub USB-C", price: 120.00 }
];


class Cart {
    constructor() {
        
        const savedCart = localStorage.getItem('techGearCart');
        this.items = savedCart ? JSON.parse(savedCart) : [];
        this.render();
    }

    
    addItem(productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            
            const itemToCart = { ...product, cartId: Date.now() };
            this.items.push(itemToCart);
            this.update();
        }
    }

    
    removeItem(cartId) {
        this.items = this.items.filter(item => item.cartId !== cartId);
        this.update();
    }

   
    clear() {
        this.items = [];
        this.update();
    }

    
    calculateTotal() {
        return this.items
            .reduce((total, item) => total + item.price, 0)
            .toFixed(2);
    }

    
    update() {
        localStorage.setItem('techGearCart', JSON.stringify(this.items));
        this.render();
    }

    
    render() {
        const cartList = document.getElementById('cart-items-list');
        const totalCostEl = document.querySelector('#total-cost');
        const countEl = document.getElementById('items-count');

        
        cartList.innerHTML = '';

        if (this.items.length === 0) {
            cartList.innerHTML = '<p style="color: #494949ff; text-align: center;">Koszyk jest pusty</p>';
        }

        
        this.items.forEach(item => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            
            div.innerHTML = `
                <div>
                    <strong>${item.name}</strong><br>
                    <small>${item.price.toFixed(2)} zł</small>
                </div>
                <button class="remove-btn" data-cartid="${item.cartId}">Usuń</button>
            `;
            cartList.appendChild(div);
        });

        
        totalCostEl.textContent = this.calculateTotal();
        countEl.textContent = this.items.length;
    }
}


const cart = new Cart();


function initProductList() {
    const listContainer = document.getElementById('products-list');
    
    products.forEach(p => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product-card';
        productDiv.innerHTML = `
            <h3>${p.name}</h3>
            <p>${p.price.toFixed(2)} PLN</p>
            <button class="add-to-cart-btn" data-id="${p.id}">Dodaj do koszyka</button>
        `;
        listContainer.appendChild(productDiv);
    });
}


document.addEventListener('DOMContentLoaded', () => {
    initProductList();

    
    document.getElementById('products-list').addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            cart.addItem(id);
        }
    });

    
    document.getElementById('cart-items-list').addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-btn')) {
            const cartId = parseInt(e.target.getAttribute('data-cartid'));
            cart.removeItem(cartId);
        }
    });

   
    document.getElementById('clear-cart').addEventListener('click', () => {
        if (cart.items.length > 0) {
            cart.clear();
        }
    });
});