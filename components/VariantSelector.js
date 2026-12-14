"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { COLOR_HEX } from "@/lib/colors";

export default function VariantSelector({ product }) {
  const { addItem } = useCart();

  const variants = product.variants;
  const colors = [...new Set(variants.map((v) => v.color))];

  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);

  if (variants.length === 0) {
    return <p className="mt-8 text-muted">Produto indisponível no momento.</p>;
  }

  const variantsOfColor = variants.filter((v) => v.color === color);
  const selected = variantsOfColor.find((v) => v.size === size);

  function handleColor(newColor) {
    setColor(newColor);
    setSize(null);
    setAdded(false);
  }

  function handleSize(newSize) {
    setSize(newSize);
    setAdded(false);
  }

  function handleAdd() {
    if (!selected) return;

    addItem({
      variantId: selected.id,
      productId: product.id,
      name: product.name,
      image: product.image,
      price: Number(product.price),
      size: selected.size,
      color: selected.color,
      stock: selected.stock,
    });

    setAdded(true);
  }

  return (
    <section className="mt-8 space-y-6">
      <div>
        <p className="mb-3 text-sm font-bold uppercase tracking-wide">
          Cor: <span className="font-normal normal-case">{color}</span>
        </p>
        <div className="flex flex-wrap gap-3">
          {colors.map((item) => (
            <button
              key={item}
              type="button"
              title={item}
              aria-label={item}
              aria-pressed={item === color}
              onClick={() => handleColor(item)}
              className={`h-9 w-9 rounded-full border ${item === color ? "ring-2 ring-brand ring-offset-2" : ""
                }`}
              style={{ backgroundColor: COLOR_HEX[item] ?? "#d1d5db" }}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-bold uppercase tracking-wide">
          Tamanho
        </p>
        <div className="flex flex-wrap gap-2">
          {variantsOfColor.map((variant) => {
            const soldOut = variant.stock === 0;
            const active = variant.size === size;

            return (
              <button
                key={variant.id}
                type="button"
                disabled={soldOut}
                aria-pressed={active}
                onClick={() => handleSize(variant.size)}
                className={`h-11 min-w-11 rounded-md border px-3 text-sm font-medium transition ${active
                  ? "border-brand bg-brand text-white"
                  : "hover:border-gray-400"
                  } ${soldOut ? "cursor-not-allowed text-muted line-through opacity-40" : ""}`}
              >
                {variant.size}
              </button>
            );
          })}
        </div>

        {selected && (
          <p className="mt-3 text-sm text-muted">
            {selected.stock <= 5 ? `Últimas ${selected.stock} unidades` : `${selected.stock} em estoque`}
          </p>
        )}
      </div>

      <div>
        <button
          type="button"
          onClick={handleAdd}
          disabled={!selected}
          className="w-full rounded-md bg-brand py-3.5 text-sm font-bold uppercase tracking-wide text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          {selected ? "Adicionar ao carrinho" : "Selecione um tamanho"}
        </button>

        {added && (
          <p className="mt-3 text-sm text-green-600">
            Adicionado ao carrinho!{" "}
            <Link href="/cart" className="font-semibold underline">
              Ver carrinho
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}