const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function getMenu(tenantId: string) {
  const res = await fetch(`${API_URL}/menu/${tenantId}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export async function createOrder(order: {
  tenantId: string;
  table?: string;
  items: { productId: string; quantity: number; note?: string }[];
}) {
  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });
  if (!res.ok) throw new Error("Error al crear la orden");
  return res.json();
}
