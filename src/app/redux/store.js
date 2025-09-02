import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../authRedux/authSlice"
import { authApi } from "../authRedux/authApi";
import { serviceApi } from "../serviceRedux/serviceApi";
import { bookingApi } from "../bookingRedux/bookingApi";


export const store=configureStore({
    reducer:{
        auth:authSlice,
        [authApi.reducerPath]:authApi.reducer,
        [serviceApi.reducerPath]:serviceApi.reducer,
        [bookingApi.reducerPath]:bookingApi.reducer,
    },

    middleware:(getdefaultmiddleware)=>{
return getdefaultmiddleware()
.concat(authApi.middleware)
.concat(serviceApi.middleware)
.concat(bookingApi.middleware)
    }
})