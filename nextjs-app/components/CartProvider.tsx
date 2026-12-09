"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartLine } from "@/lib/types";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "@/lib/catalog-data";

const STORAGE_KEY = "loulwa-cart-v1";
const MAX_QTY = 10;

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  ready: boolean;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (line: CartLine) => void;
  setQuantity: (productId: number, color: string, qty: number) => void;
  remove: (productId: number, color: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore corrupted storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const add = useCallback((line: CartLine) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.productId === line.productId && l.color === line.color);
      if (i === -1) return [...prev, { ...line, quantity: Math.min(line.quantity, MAX_QTY) }];
      const next = [...prev];
      next[i] = { ...next[i], quantity: Math.min(next[i].quantity + line.quantity, MAX_QTY) };
      return next;
    });
    setOpen(true);
  }, []);

  const setQuantity = useCallback((productId: number, color: string, qty: number) => {
    setLines((prev) =>
      prev.map((l) => (l.productId === productId && l.color === color ? { ...l, quantity: Math.max(1, Math.min(qty, MAX_QTY)) } : l)),
    );
  }, []);

  const remove = useCallback((productId: number, color: string) => {
    setLines((prev) => prev.filter((l) => !(l.productId === productId && l.color === color)));
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    return {
      lines,
      count: lines.reduce((s, l) => s + l.quantity, 0),
      subtotal,
      shipping,
      total: subtotal + shipping,
      ready,
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      add,
      setQuantity,
      remove,
      clear: () => setLines([]),
    };
  }, [lines, ready, isOpen, add, setQuantity, remove]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
