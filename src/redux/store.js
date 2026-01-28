import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./slices/products.slice";
const store = configureStore({
    reducer: {
        productSlice
    }


})

export default store