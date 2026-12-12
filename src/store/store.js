import { configureStore } from '@reduxjs/toolkit';
import otherslices from './slices/otherslices';
import productslices from './slices/productslices';
import userslices from './slices/userslices';

export const makeStore = () => {
  return configureStore({
    reducer: {
        others: otherslices,
        products: productslices,
        users: userslices
    }
  })
}