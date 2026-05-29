"use client";
import styles from "./CartDrawer.module.css";
import { CartItem } from "@/types";

interface CartDrawerProps {
  items: CartItem[];
  open: boolean;
  onClose: () => void;
  onIncrease: (productId: string) => void;
  onDecrease: (productId: string) => void;
  onConfirm: () => void;
  loading: boolean;
}

export default function CartDrawer({
  items,
  open,
  onClose,
  onIncrease,
  onDecrease,
  onConfirm,
  loading,
}: CartDrawerProps) {
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <>
      {open && <div className={styles.overlay} onClick={onClose} />}
      <div className={`${styles.drawer} ${open ? styles.open : ""}`}>
        <div className={styles.handle} />
        <div className={styles.header}>
          <h2 className={styles.title}>Tu pedido</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.items}>
          {items.length === 0 ? (
            <p className={styles.empty}>Todavía no agregaste nada</p>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className={styles.item}>
                <div className={styles.itemInfo}>
                  <span className={styles.itemName}>{item.product.name}</span>
                  <span className={styles.itemPrice}>
                    $
                    {(item.product.price * item.quantity).toLocaleString(
                      "es-AR",
                    )}
                  </span>
                </div>
                <div className={styles.itemControls}>
                  <button
                    className={styles.controlBtn}
                    onClick={() => onDecrease(item.product.id)}
                  >
                    −
                  </button>
                  <span className={styles.qty}>{item.quantity}</span>
                  <button
                    className={styles.controlBtn}
                    onClick={() => onIncrease(item.product.id)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.total}>
              <span>Total</span>
              <span className={styles.totalAmount}>
                ${total.toLocaleString("es-AR")}
              </span>
            </div>
            <button
              className={styles.confirmBtn}
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? "Enviando..." : "Confirmar pedido"}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
