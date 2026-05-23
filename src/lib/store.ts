import { configureStore } from '@reduxjs/toolkit'
// import employeesReducer from "@/lib/slice/employees/employeesSlice"
import baseApi from './api/baseApi'
import { roleSlice } from './slice/Role/roleSlice'
import authSlice from './slice/Auth/authSlice'

export const makeStore = () => {
  return configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
    //   employees: employeesReducer,
      role: roleSlice.reducer,
      auth: authSlice,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
  })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
