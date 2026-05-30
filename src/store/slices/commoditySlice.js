import { nanoid } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

const commoditySlice = createSlice({
  name: "commodity",
  initialState: {
    searchTerm: "",
    commodities: [],
  },
  reducers: {
    changeSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
    addCommodity(state, action) {
      state.commodities.push({
        name: action.payload.name,
        cost: action.payload.cost,
        id: nanoid(),
      });
    },
    removeCommodity(state, action) {
      state.commodities = state.commodities.filter((c) => {
        return c.id !== action.payload;
      });
    },
  },
});

export const { changeSearchTerm, addCommodity, removeCommodity } =
  commoditySlice.actions;
export const commodityReducer = commoditySlice.reducer;
