"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "solelab-cart";

export function CartProvider({ children }) {
    const [items, setItems] = useState([]);
    const [loaded, setLoaded] = useState(false);

    // Carrega o carrinho salvo, uma vez, depois que a página monta
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) setItems(JSON.parse(saved));
        } catch {
            // se o conteúdo estiver corrompido, começa com carrinho vazio
        }
        setLoaded(true);
    }, []);

    // Salva a cada mudança (só depois do carregamento inicial)
    useEffect(() => {
        if (loaded) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        }
    }, [items, loaded]);

    function addItem(newItem) {
        setItems((current) => {
            const existing = current.find((i) => i.variantId === newItem.variantId);

            if (existing) {
                return current.map((i) =>
                    i.variantId === newItem.variantId
                        ? { ...i, quantity: Math.min(i.quantity + 1, i.stock) }
                        : i
                );
            }

            return [...current, { ...newItem, quantity: 1 }];
        });
    }

    function updateQuantity(variantId, quantity) {
        setItems((current) =>
            current.map((i) =>
                i.variantId === variantId ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock)) } : i
            )
        );
    }

    function removeItem(variantId) {
        setItems((current) => current.filter((i) => i.variantId !== variantId));
    }

    function clearCart() {
        setItems([]);
    }

    const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                loaded,
                addItem,
                updateQuantity,
                removeItem,
                clearCart,
                totalItems,
                totalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart deve ser usado dentro de <CartProvider>");
    }
    return context;
}