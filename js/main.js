// ============================================================
// TechZone — JavaScript Principal
// ============================================================

// ---------- Carrito de Compras (localStorage) ----------
const Cart = {
    KEY: 'techzone_cart',

    getItems() {
        const data = localStorage.getItem(this.KEY);
        return data ? JSON.parse(data) : [];
    },

    addItem(product) {
        const items = this.getItems();
        const existing = items.find(item => item.id === product.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            items.push({ ...product, quantity: 1 });
        }
        localStorage.setItem(this.KEY, JSON.stringify(items));
        this.updateBadge();
    },

    removeItem(productId) {
        let items = this.getItems();
        items = items.filter(item => item.id !== productId);
        localStorage.setItem(this.KEY, JSON.stringify(items));
        this.updateBadge();
    },

    updateQuantity(productId, quantity) {
        const items = this.getItems();
        const item = items.find(i => i.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
        }
        localStorage.setItem(this.KEY, JSON.stringify(items));
        this.updateBadge();
    },

    getTotal() {
        return this.getItems().reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    getCount() {
        return this.getItems().reduce((sum, item) => sum + item.quantity, 0);
    },

    clear() {
        localStorage.removeItem(this.KEY);
        this.updateBadge();
    },

    updateBadge() {
        const badge = document.getElementById('cart-count');
        if (badge) {
            const count = this.getCount();
            badge.textContent = count;
            badge.style.display = count > 0 ? 'inline' : 'none';
        }
    }
};

// ---------- Inicialización ----------
document.addEventListener('DOMContentLoaded', () => {
    Cart.updateBadge();

    // Botones "Agregar al carrito"
    document.querySelectorAll('[data-add-cart]').forEach(btn => {
        btn.addEventListener('click', () => {
            const product = {
                id: btn.dataset.id,
                name: btn.dataset.name,
                price: parseFloat(btn.dataset.price),
                image: btn.dataset.image || ''
            };
            Cart.addItem(product);

            // Feedback visual
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="bi bi-check-lg"></i> ¡Agregado!';
            btn.classList.add('btn-success');
            btn.classList.remove('btn-warning');
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.classList.remove('btn-success');
                btn.classList.add('btn-warning');
            }, 1500);
        });
    });
});
