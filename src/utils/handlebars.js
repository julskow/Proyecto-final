function eq(a, b) {
  return String(a) === String(b);
}

function formatCurrency(value) {
  const numericValue = Number(value) || 0;
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 2,
  }).format(numericValue);
}

function multiply(a, b) {
  return (Number(a) || 0) * (Number(b) || 0);
}

module.exports = {
  eq,
  formatCurrency,
  multiply,
};
