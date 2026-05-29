"use client";
import Image from "next/image";
import styles from "./ProductCard.module.css";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className={styles.image}
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <span>🍽️</span>
          </div>
        )}
        {!product.available && (
          <div className={styles.unavailableBadge}>Sin stock</div>
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{product.name}</h3>
        {product.description && (
          <p className={styles.description}>{product.description}</p>
        )}
        <div className={styles.footer}>
          <span className={styles.price}>
            ${product.price.toLocaleString("es-AR")}
          </span>
          <button
            className={styles.addBtn}
            onClick={() => onAdd(product)}
            disabled={!product.available}
            aria-label={`Agregar ${product.name}`}
          >
            +
          </button>
        </div>
      </div>
    </article>
  );
}
