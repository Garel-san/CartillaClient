"use client";
import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/Header/Header";
import CategoryTabs from "@/components/CategoryTabs/CategoryTabs";
import ProductCard from "@/components/ProductCard/ProductCard";
import CartDrawer from "@/components/CartDrawer/CartDrawer";
import { getMenu, createOrder } from "@/lib/api";
import { mockTenant, mockCategories } from "@/lib/mock";
import { Category, CartItem, Product } from "@/types";
import styles from "./page.module.css";

export default function MenuPage() {
  const { tenantId } = useParams<{ tenantId: string }>();

  const [tenantName, setTenantName] = useState("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCat, setActiveCat] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLElement>>({});

  useEffect(() => {
    getMenu(tenantId)
      .then((data) => {
        if (data) {
          setTenantName(data.tenant.name);
          setCategories(data.categories);
          if (data.categories.length > 0) setActiveCat(data.categories[0].id);
        } else {
          // Sin backend: usar mock
          setTenantName(mockTenant.name);
          setCategories(mockCategories);
          setActiveCat(mockCategories[0].id);
        }
      })
      .catch(() => {
        setTenantName(mockTenant.name);
        setCategories(mockCategories);
        setActiveCat(mockCategories[0].id);
      });
  }, [tenantId]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveCat(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    Object.values(sectionRefs.current).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [categories]);

  function scrollToCategory(id: string) {
    setActiveCat(id);
    sectionRefs.current[id]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function addToCart(product: Product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function increase(productId: string) {
    setCart((prev) =>
      prev.map((i) =>
        i.product.id === productId ? { ...i, quantity: i.quantity + 1 } : i,
      ),
    );
  }

  function decrease(productId: string) {
    setCart((prev) => {
      const item = prev.find((i) => i.product.id === productId);
      if (!item) return prev;
      if (item.quantity === 1)
        return prev.filter((i) => i.product.id !== productId);
      return prev.map((i) =>
        i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i,
      );
    });
  }

  async function confirmOrder() {
    setLoading(true);
    try {
      await createOrder({
        tenantId,
        items: cart.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
        })),
      });
      setCart([]);
      setDrawerOpen(false);
      setConfirmed(true);
      setTimeout(() => setConfirmed(false), 3000);
    } catch {
      // Con mock, simulamos éxito igual
      setCart([]);
      setDrawerOpen(false);
      setConfirmed(true);
      setTimeout(() => setConfirmed(false), 3000);
    } finally {
      setLoading(false);
    }
  }

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);

  return (
    <div className={styles.page}>
      <Header tenantName={tenantName} />

      {categories.length > 0 && (
        <CategoryTabs
          categories={categories}
          activeId={activeCat}
          onSelect={scrollToCategory}
        />
      )}

      <main className={styles.main}>
        {categories.map((cat) => (
          <section
            key={cat.id}
            id={cat.id}
            ref={(el) => {
              if (el) sectionRefs.current[cat.id] = el;
            }}
            className={styles.section}
          >
            <h2 className={styles.categoryTitle}>{cat.name}</h2>
            <div className={styles.grid}>
              {cat.products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                />
              ))}
            </div>
          </section>
        ))}
      </main>

      {totalItems > 0 && !drawerOpen && (
        <button className={styles.cartBar} onClick={() => setDrawerOpen(true)}>
          <span className={styles.cartCount}>{totalItems}</span>
          <span>Ver pedido</span>
          <span className={styles.cartTotal}>
            ${totalPrice.toLocaleString("es-AR")}
          </span>
        </button>
      )}

      {confirmed && (
        <div className={styles.toast}>✓ Pedido enviado correctamente</div>
      )}

      <CartDrawer
        items={cart}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onIncrease={increase}
        onDecrease={decrease}
        onConfirm={confirmOrder}
        loading={loading}
      />
    </div>
  );
}
