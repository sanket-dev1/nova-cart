import { createContext, useContext, useMemo, useReducer } from 'react'

const CartContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find((i) => i.id === action.payload.id)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === action.payload.id ? { ...i, qty: i.qty + (action.payload.qty || 1) } : i
          ),
        }
      }
      return { items: [...state.items, { ...action.payload, qty: action.payload.qty || 1 }] }
    }
    case 'REMOVE':
      return { items: state.items.filter((i) => i.id !== action.payload) }
    case 'UPDATE_QTY':
      return {
        items: state.items.map((i) =>
          i.id === action.payload.id ? { ...i, qty: Math.max(1, action.payload.qty) } : i
        ),
      }
    case 'CLEAR':
      return { items: [] }
    case 'APPLY_COUPON':
      return { ...state, coupon: action.payload }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: [], coupon: null })

  const value = useMemo(() => {
    const subtotal = state.items.reduce((sum, i) => sum + i.price * i.qty, 0)
    const discount = state.coupon ? subtotal * state.coupon.percent : 0
    const tax = (subtotal - discount) * 0.08
    const delivery = subtotal > 0 && subtotal - discount < 75 ? 6.99 : 0
    const total = subtotal - discount + tax + delivery
    const count = state.items.reduce((sum, i) => sum + i.qty, 0)

    return {
      items: state.items,
      coupon: state.coupon,
      count,
      subtotal,
      discount,
      tax,
      delivery,
      total,
      addToCart: (product, qty = 1) => dispatch({ type: 'ADD', payload: { ...product, qty } }),
      removeFromCart: (id) => dispatch({ type: 'REMOVE', payload: id }),
      updateQty: (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
      applyCoupon: (coupon) => dispatch({ type: 'APPLY_COUPON', payload: coupon }),
    }
  }, [state])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
