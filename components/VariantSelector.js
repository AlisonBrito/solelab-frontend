"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function VariantSelector({ product }) {
  const { addItem } = useCart();
  const [selectedId, setSelectedId] = useState(null);
  const [added, setAdded] = useState(false);

  const variants = product.variants;
  const selected = variants.find((v) => v.id === selectedId);

  function handleSelect(id) {
    setSelectedId(id);
    setAdded(false);
  }

  function handleAdd() {
    if (!selected) return;

    addItem({
      variantId: selected.id,
      productId: product.id,
      name: product.name,
      price: Number(product.price),
      size: selected.size,
      color: selected.color,
      stock: selected.stock,
    });

    setAdded(true);
  }

  return (
    <section className="mt-8">
      <h2 className="mb-3 font-semibold">Escolha tamanho e cor</h2>

      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => {
          const soldOut = variant.stock === 0;
          const isSelected = variant.id === selectedId;

          return (
            <button
              key={variant.id}
              disabled={soldOut}
              onClick={() => handleSelect(variant.id)}
              className={`rounded-md border px-4 py-2 text-sm transition ${
                isSelected ? "border-white bg-white text-black" : ""
              } ${soldOut ? "cursor-not-allowed opacity-40" : "hover:border-gray-400"}`}
            >
              {variant.size} · {variant.color}
            </button>
          );
        })}
      </div>

      {selected && (
        <p className="mt-3 text-sm text-gray-400">
          {selected.stock <= 5
            ? `Últimas ${selected.stock} unidades`
            : `${selected.stock} em estoque`}
        </p>
      )}

      <button
        onClick={handleAdd}
        disabled={!selected}
        className="mt-6 rounded-md bg-white px-6 py-3 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-40"
      >
        Adicionar ao carrinho
      </button>

      {added && (
        <p className="mt-3 text-sm text-green-400">
          Adicionado!{" "}
          <Link href="/cart" className="underline">
            Ver carrinho
          </Link>
        </p>
      )}
    </section>
  );
}