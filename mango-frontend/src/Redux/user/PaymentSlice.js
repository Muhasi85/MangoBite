import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  paymentDetail: null,
  orderDetails: null,
  status: null,
  loading: false,
  error: null,
};

const paymentSlice = createSlice({
  name: "payment",
  initialState,
  reducers: {
    createOrder: (state) => {
      state.loading = true;
      state.error = false;
    },

    OrderCreateSuccess: (state, action) => {
      state.orderDetails = action.payload;
      state.loading = true;
      state.error = false;
    },
    OrderCreateFailure: (state, action) => {
      state.orderDetails = null;
      state.loading = false;
      state.error = action.payload;
    },
    createPaymentStart: (state) => {
      state.loading = true;
      state.status = "PENDING";
    },

    createPaymentSuccess: (state, action) => {
      state.paymentDetail = action.payload;
      state.status = "PENDING";
      state.loading = false;
      state.error = null;
    },
    paymentFailure: (state, action) => {
      state.status = "FAILED";
      state.loading = false;
      state.error = action.payload;
    },
    resetPayment: () => initialState,
  },
});

export const {
  createOrder,
  OrderCreateSuccess,
  OrderCreateFailure,
  createPaymentStart,
  createPaymentSuccess,
  paymentFailure,
  resetPayment,
} = paymentSlice.actions;

export default paymentSlice.reducer;
