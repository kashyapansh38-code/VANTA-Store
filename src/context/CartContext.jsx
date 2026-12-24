import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "vanta-cart-v1";
const MAX_QTY = 10;

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.find((item) => item.key === action.item.key);
      if (exists) {
        return state.map((item) =>
          item.key === action.item.key
            ? { ...item, qty: Math.min(item.qty + action.item.qty, MAX_QTY) }
            : item
        );
      }
      return [...state, action.item];
    }
    case "QTY":
      return state.map((item) =>
        item.key === action.key
          ? { ...item, qty: Math.min(MAX_QTY, Math.max(1, action.qty)) }
          : item
      );
    case "REMOVE":
      return state.filter((item) => item.key !== action.key);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, null, loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage might be full or blocked; the cart still works in memory */
    }
  }, [items]);

  const value = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

    const addItem = (product, { size, color, qty = 1 }) => {
      dispatch({
        type: "ADD",
        item: {
          key: `${product.id}-${size}-${color}`,
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.images[0],
          size,
          color,
          qty,
        },
      });
    };

    return {
      items,
      count,
      subtotal,
      addItem,
      updateQty: (key, qty) => dispatch({ type: "QTY", key, qty }),
      removeItem: (key) => dispatch({ type: "REMOVE", key }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}