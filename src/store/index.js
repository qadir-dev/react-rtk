import { configureStore } from "@reduxjs/toolkit";
import {
  commodityReducer,
  changeSearchTerm,
  addCommodity,
  removeCommodity,
} from "./slices/commoditySlice";
import { formReducer, changeName, changeCost } from "./slices/formSlices";

const store = configureStore({
  reducer: {
    commodity: commodityReducer,
    form: formReducer,
  },
});

export {
  store,
  changeName,
  changeCost,
  changeSearchTerm,
  addCommodity,
  removeCommodity,
};
