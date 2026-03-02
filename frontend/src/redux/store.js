import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import storage from "redux-persist/lib/storage";
import authReducer from "./slices/authSlice";
import userReducer from "./slices/usersSlice";
import empReducer from "./slices/employeeSlice";
import projectReducer from "./slices/projectSlice";
import permissionsReducer from "./slices/permissionSlice";

const rootReducer = combineReducers({
  adminauth: authReducer,
  users: userReducer,
  employees: empReducer,
  projects: projectReducer,
  permissions: permissionsReducer,  
});


const persistConfig = {
  key: "root",
  storage,
  whitelist: ["adminauth"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);


export const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);