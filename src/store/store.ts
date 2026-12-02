import { configureStore } from "@reduxjs/toolkit";
import suits from "@/features/suits/suitsSlice";
import booking from "@/features/booking/bookingSlice";
export const makeStore = () => configureStore({ reducer: { suits, booking } });
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
