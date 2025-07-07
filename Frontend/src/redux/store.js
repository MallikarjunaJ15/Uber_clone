import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice";
import captainSlice from "./captainSlice";
import rideSlice from "./rideSlice";
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

// Persist config
const persistConfig = {
  key: "root",
  version: 1,
  storage,
  blacklist: ["socketio"],
};

const rootReducer = combineReducers({
  user: userSlice,
  captain: captainSlice,
  ride: rideSlice,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export default store;
