import { configureStore } from "@reduxjs/toolkit";
import addressReducer from "../State/AddressSlice"
import StickyReducer from './StickySlice'
export const store = configureStore({

    reducer: {

        address: addressReducer,
        sticky:StickyReducer

    }

});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;