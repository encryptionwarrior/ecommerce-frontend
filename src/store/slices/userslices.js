import { createSlice } from "@reduxjs/toolkit";

const initialState = {
   userdetails: "",
}

const userSlice = createSlice({
    name: "userReducers",
    initialState,
    reducers: {
        USERDETAILS : (state, action) => {
           state.userdetails = action.payload;
        },
     }
});

export const { USERDETAILS } = userSlice.actions;

export default userSlice.reducer;