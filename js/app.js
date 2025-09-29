// Сайт розроблено студенткою Петрусенко Анастасією, група 5-3з ФЕМП

document.addEventListener('DOMContentLoaded', () => {
    // Перевіряємо, чи ми на сторінці каталогу
    if (document.getElementById('product-gallery')) {
        
        const products = [
            { id: 1, name: 'Букет "Ніжність"', price: 850, image: 'images/bouquet1.jpg' },
            { id: 2, name: 'Букет "Пристрасть"', price: 1200, image: 'images/bouquet2.jpg' },
            { id: 3, name: 'Букет "Сонячний день"', price: 750, image: 'images/bouquet3.jpg' },
            { id: 4, name: 'Букет "Весняний подих"', price: 980, image: 'images/bouquet4.jpg' },
            { id: 5, name: 'Букет "Елегантність"', price: 1500, image: 'images/bouquet5.jpg' },
            { id: 6, name: 'Букет "Польова казка"', price: 650, image: 'images/bouquet6.jpg' }
        ];

        let cart = [];
        const gallery = document.getElementById('product-gallery');
        const cartItemsContainer = document.getElementById('cart-items');
        const totalPriceEl = document.getElementById('total-price');

        function renderProducts() {
            gallery.innerHTML = '';
            products.forEach(product => {
                const productCard = `
                    <div class="product-card">
                        <img src="${product.image}" alt="${product.name}">
                        <div class="product-info">
                            <h3>${product.name}</h3>
                            <p class="price">${product.price} грн</p>
                            <button class="select-btn" data-id="${product.id}">Обрати</button>
                        </div>
                    </div>
                `;
                gallery.innerHTML += productCard;
            });
        }

        function renderCart() {
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p>Ваш кошик порожній.</p>';
                totalPriceEl.textContent = '0';
                return;
            }
            let cartHTML = '<ul>';
            cart.forEach(item => {
                cartHTML += `<li><span>${item.name}</span> <span>${item.price} грн</span></li>`;
            });
            cartHTML += '</ul>';
            cartItemsContainer.innerHTML = cartHTML;
            const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
            totalPriceEl.textContent = totalPrice;
        }

        gallery.addEventListener('click', (event) => {
            if (event.target.classList.contains('select-btn')) {
                const productId = parseInt(event.target.getAttribute('data-id'));
                const selectedProduct = products.find(p => p.id === productId);
                if (selectedProduct) {
                    cart.push(selectedProduct);
                    renderCart();
                }
            }
        });

        renderProducts();
        renderCart();
    }
});