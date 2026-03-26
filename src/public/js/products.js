async function addToCart(cartId, productId) {
  const response = await fetch(`/api/carts/${cartId}/products/${productId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ quantity: 1 }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'No se pudo agregar el producto');
  }

  return data;
}

async function removeFromCart(cartId, productId) {
  const response = await fetch(`/api/carts/${cartId}/products/${productId}`, {
    method: 'DELETE',
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'No se pudo quitar el producto');
  }

  return data;
}

async function clearCart(cartId) {
  const response = await fetch(`/api/carts/${cartId}`, {
    method: 'DELETE',
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'No se pudo vaciar el carrito');
  }

  return data;
}

async function updateCartQuantity(cartId, productId, quantity) {
  const response = await fetch(`/api/carts/${cartId}/products/${productId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ quantity }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'No se pudo actualizar la cantidad');
  }

  return data;
}

function setupAddToCartButtons() {
  const buttons = document.querySelectorAll('[data-action="add-to-cart"]');

  buttons.forEach((button) => {
    button.addEventListener('click', async () => {
      const cartId = button.dataset.cid;
      const productId = button.dataset.pid;

      if (!cartId || !productId) {
        window.alert('Faltan datos para agregar al carrito.');
        return;
      }

      button.disabled = true;
      const originalText = button.textContent;
      button.textContent = 'Agregando...';

      try {
        await addToCart(cartId, productId);
        button.textContent = 'Agregado';
        setTimeout(() => {
          button.textContent = originalText;
          button.disabled = false;
        }, 1000);
      } catch (error) {
        window.alert(error.message);
        button.textContent = originalText;
        button.disabled = false;
      }
    });
  });
}

function setupRemoveFromCartButtons() {
  const buttons = document.querySelectorAll('[data-action="remove-from-cart"]');

  buttons.forEach((button) => {
    button.addEventListener('click', async () => {
      const cartId = button.dataset.cid;
      const productId = button.dataset.pid;

      if (!cartId || !productId) {
        window.alert('Faltan datos para quitar el producto.');
        return;
      }

      button.disabled = true;
      const originalText = button.textContent;
      button.textContent = 'Quitando...';

      try {
        await removeFromCart(cartId, productId);
        window.location.reload();
      } catch (error) {
        window.alert(error.message);
        button.textContent = originalText;
        button.disabled = false;
      }
    });
  });
}

function setupClearCartButton() {
  const button = document.querySelector('[data-action="clear-cart"]');
  if (!button) return;

  button.addEventListener('click', async () => {
    const cartId = button.dataset.cid;

    if (!cartId) {
      window.alert('No se encontró el carrito a vaciar.');
      return;
    }

    const confirmed = window.confirm(
      '¿Seguro que querés eliminar todos los productos del carrito?'
    );

    if (!confirmed) return;

    button.disabled = true;
    const originalText = button.textContent;
    button.textContent = 'Vaciando...';

    try {
      await clearCart(cartId);
      window.location.reload();
    } catch (error) {
      window.alert(error.message);
      button.textContent = originalText;
      button.disabled = false;
    }
  });
}

function setupUpdateQuantityButtons() {
  const buttons = document.querySelectorAll('[data-action="update-cart-quantity"]');

  buttons.forEach((button) => {
    button.addEventListener('click', async () => {
      const cartId = button.dataset.cid;
      const productId = button.dataset.pid;
      const input = document.querySelector(
        `[data-action="quantity-input"][data-cid="${cartId}"][data-pid="${productId}"]`
      );

      if (!cartId || !productId || !input) {
        window.alert('Faltan datos para actualizar la cantidad.');
        return;
      }

      const quantity = Number.parseInt(input.value, 10);
      if (!Number.isInteger(quantity) || quantity < 1) {
        window.alert('La cantidad debe ser un número entero mayor o igual a 1.');
        input.focus();
        return;
      }

      button.disabled = true;
      input.disabled = true;
      const originalText = button.textContent;
      button.textContent = 'Actualizando...';

      try {
        await updateCartQuantity(cartId, productId, quantity);
        window.location.reload();
      } catch (error) {
        window.alert(error.message);
        button.textContent = originalText;
        button.disabled = false;
        input.disabled = false;
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupAddToCartButtons();
  setupRemoveFromCartButtons();
  setupClearCartButton();
  setupUpdateQuantityButtons();
});
