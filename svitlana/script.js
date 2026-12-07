let cart = [];

document.addEventListener("DOMContentLoaded", () => {
    const plusButtons = document.querySelectorAll('.btn-add');

    if (plusButtons.length > 0) {
        plusButtons.forEach(button => {
            button.addEventListener('click', (event) => {
                const productCard = event.target.closest('.menu-card'); 
                
                if (productCard) {
                    const productName = productCard.querySelector('h3').innerText;
                    const priceText = productCard.querySelector('.price').innerText;
                    const productPrice = parseFloat(priceText.replace('€', '').replace(',', '.').trim());

                    addToCart(productName, productPrice);
                }
            });
        });
    }
});

function addToCart(name, price) {
    cart.push({ name: name, price: price });
    updateCartUI();
}

function updateCartUI() {
    const cartCountEl = document.getElementById('cart-count');
    if (cartCountEl) cartCountEl.innerText = cart.length;

    const listEl = document.getElementById('cart-items-list');
    const totalEl = document.getElementById('cart-total-price');
    
    if (listEl && totalEl) {
        listEl.innerHTML = '';
        let totalPrice = 0;

        cart.forEach((item) => {
            const li = document.createElement('li');
            li.innerText = `${item.name} — ${item.price.toFixed(2).replace('.', ',')} €`;
            listEl.appendChild(li);
            totalPrice += item.price;
        });

        totalEl.innerText = totalPrice.toFixed(2).replace('.', ',');
    }
}

function toggleCartModal() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        if (modal.style.display === 'none' || modal.style.display === '') {
            modal.style.display = 'flex';
        } else {
            modal.style.display = 'none';
        }
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Ihr Warenkorb ist leer!");
        return;
    }
    alert("Weiterleitung zum Zahlungsanbieter... Vielen Dank für Ihre Bestellung bei HARTH COFFEE!");
    cart = [];
    updateCartUI();
    toggleCartModal();
}
// Подписка на рассылку / Newsletter-Anmeldung
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Отменяем перезагрузку страницы / Seitenreload verhindern
    const emailInput = document.getElementById('newsletterEmail');
    const message = document.getElementById('newsletterMessage');

    if (emailInput.value.trim() !== '') {
      message.textContent = 'Vielen Dank für Ihre Anmeldung! (' + emailInput.value + ')';
      emailInput.value = '';
    }
  });
}