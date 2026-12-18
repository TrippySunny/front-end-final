const MOCK_ENDPOINT = `${import.meta.env.BASE_URL}products.json`;
const API_BASE = import.meta.env.VITE_API_URL || "";

const NETWORK_DELAY = 350;

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function request(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Запрос не удался: ${response.status}`);
  }
  return response.json();
}

export async function getProducts() {
  if (API_BASE) {
    return request(`${API_BASE}/products`);
  }
  await wait(NETWORK_DELAY);
  return request(MOCK_ENDPOINT);
}

export async function getProductById(productId) {
  const products = await getProducts();
  const key = String(productId);
  const product = products.find((item) => item.id === key || item.slug === key);
  return product || null;
}
