
const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://mern-expense-tracker-api-5rvy.onrender.com/api";

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("expenseTrackerToken");

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && token) {
      localStorage.removeItem("expenseTrackerToken");
      window.dispatchEvent(new Event("expense-tracker:unauthorized"));
    }

    throw new Error(
      data.message || "Something went wrong. Please try again."
    );
  }

  return data;
}
