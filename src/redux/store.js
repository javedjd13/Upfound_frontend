import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { rootReducers } from "./root-reducer";
import { Apiservices } from "./api-service";
import { locationApi } from "./apis/locationApi";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "profile", "job"], // only persist auth slice
};

const persistedReducer = persistReducer(persistConfig, rootReducers);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // because of redux-persist
    })
      .concat(Apiservices.middleware)
      .concat(locationApi.middleware),
});

export const persistor = persistStore(store);
