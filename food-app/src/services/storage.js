import axios from "axios";

const API_BASE_URL = "http://localhost:8086";

// ─── JWT Interceptor ──────────────────────────────────────────────────────────
// Automatically attach JWT token to every request if present in localStorage
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

// ─── 401 Response Interceptor ─────────────────────────────────────────────────
// If backend returns 401 (token expired/invalid), clear storage and redirect to login
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Don't redirect if we're already on the login page or if it's the login API call
      const isLoginPage = window.location.pathname === "/";
      const isLoginRequest = error.config?.url?.includes("/api/auth/login");
      if (!isLoginPage && !isLoginRequest) {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("ownerId");
        localStorage.removeItem("customerId");
        localStorage.removeItem("userName");
        window.location.href = "/";
      }
    }
    return Promise.reject(error);
  }
);

function normalizeMenuItem(raw) {
  if (!raw || typeof raw !== "object") return raw;

  const itemName = raw.itemName ?? raw.name ?? raw.menuItemName ?? "";
  const itemPrice = raw.itemPrice ?? raw.price ?? raw.menuItemPrice ?? raw.cost ?? 0;
  const itemDescription = raw.itemDescription ?? raw.description ?? raw.menuItemDescription ?? "";
  const isSpecial = raw.isSpecial ?? raw.special ?? false;

  return {
    ...raw,
    itemName,
    itemPrice,
    itemDescription,
    isSpecial,
  };
}

// ─── Restaurants (Backend) ────────────────────────────────────────────────────
export async function getRestaurants(params = {}) {
  // params can include ownerId
  const response = await axios.get(`${API_BASE_URL}/restaurants`, { params });
  return response.data;
}

export async function getRestaurantById(id) {
  const response = await axios.get(`${API_BASE_URL}/restaurants/${id}`);
  return response.data;
}

export async function addRestaurant(restaurant, ownerId) {
  const response = await axios.post(`${API_BASE_URL}/restaurants`, restaurant, {
    params: ownerId ? { ownerId } : {},
  });
  return response.data;
}


// ─── Menu Items (Backend) ─────────────────────────────────────────────────────
export async function getMenuItems(restaurantId) {
  const response = await axios.get(
    `${API_BASE_URL}/restaurants/${restaurantId}/menu-items`
  );

  const data = response.data;
  if (Array.isArray(data)) return data.map(normalizeMenuItem);
  if (Array.isArray(data?.items)) return data.items.map(normalizeMenuItem);
  if (Array.isArray(data?.menuItems)) return data.menuItems.map(normalizeMenuItem);
  return [];
}

export async function getMenuItemById(id) {
  const response = await axios.get(`${API_BASE_URL}/menu-items/${id}`);
  return normalizeMenuItem(response.data);
}

export async function addMenuItem(restaurantId, item) {
  const payload = {
    itemName: item?.itemName ?? item?.name,
    itemPrice: item?.itemPrice ?? item?.price,
    itemDescription: item?.itemDescription ?? item?.description,
    isSpecial: item?.isSpecial ?? false,
  };
  const response = await axios.post(
    `${API_BASE_URL}/restaurants/${restaurantId}/menu-items`,
    payload
  );
  return normalizeMenuItem(response.data);
}



// ─── Orders (Backend) ─────────────────────────────────────────────────────────
export async function getOrders({ customerId, restaurantId } = {}) {
  if (!customerId && !restaurantId) {
    throw new Error("Either customerId or restaurantId must be provided to getOrders (backend requirement)");
  }
  let url = `${API_BASE_URL}/orders`;
  const params = [];
  if (customerId) params.push(`customerId=${customerId}`);
  if (restaurantId) params.push(`restaurantId=${restaurantId}`);
  if (params.length) url += `?${params.join("&")}`;
  const response = await axios.get(url);
  return response.data;
}

export async function getOrderById(id) {
  const response = await axios.get(`${API_BASE_URL}/orders/${id}`);
  return response.data;
}

export async function saveOrder(order) {
  const response = await axios.post(`${API_BASE_URL}/orders`, order);
  return response.data;
}

export async function updateOrderStatus(orderId, status) {
  // Send { orderStatus: status } to match backend API expectation
  const response = await axios.put(`${API_BASE_URL}/orders/${orderId}`, {
    orderStatus: status,
  });
  return response.data;
}

// ─── Cart (Local Storage) ─────────────────────────────────────────────────────
export function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

export function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

