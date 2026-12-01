import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from './store';

export interface CartComboItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  combos: CartComboItem[];
  discountCode: string | null;
}

const initialState: CartState = {
  combos: [],
  discountCode: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addCombo: (state, action: PayloadAction<Omit<CartComboItem, 'quantity'>>) => {
      const existing = state.combos.find((c) => c.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.combos.push({ ...action.payload, quantity: 1 });
      }
    },
    increaseComboQty: (state, action: PayloadAction<string>) => {
      const item = state.combos.find((c) => c.id === action.payload);
      if (item) item.quantity += 1;
    },
    decreaseComboQty: (state, action: PayloadAction<string>) => {
      const idx = state.combos.findIndex((c) => c.id === action.payload);
      if (idx !== -1) {
        if (state.combos[idx].quantity > 1) {
          state.combos[idx].quantity -= 1;
        } else {
          state.combos.splice(idx, 1);
        }
      }
    },
    applyDiscountCode: (state, action: PayloadAction<string | null>) => {
      state.discountCode = action.payload ? action.payload.trim().toUpperCase() : null;
    },
    clearCart: (state) => {
      state.combos = [];
      state.discountCode = null;
    },
  },
});

export const {
  addCombo,
  increaseComboQty,
  decreaseComboQty,
  applyDiscountCode,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;

// Selectors & createSelector (Memoization)
const selectSelectedSeats = (state: RootState) => state.booking.selectedSeats;
const selectSeatPrice = (state: RootState) => state.booking.showtime?.price ?? 0;
const selectCartCombos = (state: RootState) => state.cart.combos;
const selectDiscountCode = (state: RootState) => state.cart.discountCode;

export const selectSeatsTotal = createSelector(
  [selectSelectedSeats, selectSeatPrice],
  (seats, price) => seats.length * price
);

export const selectCombosTotal = createSelector([selectCartCombos], (combos) =>
  combos.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

export const selectDiscountAmount = createSelector(
  [selectSeatsTotal, selectCombosTotal, selectDiscountCode],
  (seatsTotal, combosTotal, code) => {
    const subtotal = seatsTotal + combosTotal;
    const rates: Record<string, number> = {
      MOVIE10: 0.1,
      VIP20: 0.2,
    };
    const rate = code ? rates[code] ?? 0 : 0;
    return Math.round(subtotal * rate);
  }
);

export const selectCheckoutSummary = createSelector(
  [selectSeatsTotal, selectCombosTotal, selectDiscountAmount],
  (seatsTotal, combosTotal, discountAmount) => ({
    seatsTotal,
    combosTotal,
    discountAmount,
    finalTotal: Math.max(0, seatsTotal + combosTotal - discountAmount),
  })
);