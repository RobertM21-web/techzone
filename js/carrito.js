// ============================================================
// TechZone — Carrito de Compras (página carrito.html)
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    renderCart();

    // Botón vaciar carrito
    const clearBtn = document.getElementById('clear-cart');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm('¿Estás seguro de vaciar el carrito?')) {
                Cart.clear();
                renderCart();
            }
        });
    }
});

function renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const subtotalEl = document.getElementById('cart-subtotal');
    const emptyMsg = document.getElementById('cart-empty');
    const cartContent = document.getElementById('cart-content');

    if (!container) return;

    const items = Cart.getItems();

    if (items.length === 0) {
        if (emptyMsg) emptyMsg.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        return;
    }

    if (emptyMsg) emptyMsg.style.display = 'none';
    if (cartContent) cartContent.style.display = 'block';

    container.innerHTML = items.map(item => `
        <div class="cart-item d-flex align-items-center gap-3">
            <div class="bg-light rounded d-flex align-items-center justify-content-center" style="width:80px;height:80px;min-width:80px;">
                <i class="bi bi-box-seam fs-3 text-secondary"></i>
            </div>
            <div class="flex-grow-1">
                <h6 class="mb-1">${item.name}</h6>
                <span class="text-muted small">$${item.price.toFixed(2)} c/u</span>
            </div>
            <div class="d-flex align-items-center gap-2">
                <button class="btn btn-sm btn-outline-secondary" onclick="changeQty('${item.id}', ${item.quantity - 1})">
                    <i class="bi bi-dash"></i>
                </button>
                <span class="fw-bold px-2">${item.quantity}</span>
                <button class="btn btn-sm btn-outline-secondary" onclick="changeQty('${item.id}', ${item.quantity + 1})">
                    <i class="bi bi-plus"></i>
                </button>
            </div>
            <div class="text-end" style="min-width:80px;">
                <span class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart('${item.id}')">
                <i class="bi bi-trash"></i>
            </button>
        </div>
    `).join('');

    const total = Cart.getTotal();
    if (subtotalEl) subtotalEl.textContent = `$${total.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

function changeQty(id, qty) {
    if (qty < 1) {
        removeFromCart(id);
        return;
    }
    Cart.updateQuantity(id, qty);
    renderCart();
}

function removeFromCart(id) {
    Cart.removeItem(id);
    renderCart();
}
