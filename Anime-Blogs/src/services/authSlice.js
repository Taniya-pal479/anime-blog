import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // Use a helper function to avoid JSON.parse errors
  user: (() => {
    try {
      const stored = localStorage.getItem("user");
      return (stored && stored !== "undefined") ? JSON.parse(stored) : null;
    } catch (e) {
      console.log(e)
      return null;
    }
  })(),
  token: localStorage.getItem("token") || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
 // AuthSlice.js
reducers: {
 SetUsers(state, action) {
    console.log("Payload received in Slice:", action.payload);

    // Based on image_bc5e40.png, the token is at payload.data.data.accessToken
    // or sometimes payload.data.accessToken depending on how you dispatch.
    const responseData = action.payload.data?.data || action.payload.data || action.payload; 

    if (responseData && responseData.accessToken) {
        state.user = responseData; 
        state.token = responseData.accessToken; // Now this will NOT be undefined
        localStorage.setItem("token", responseData.accessToken);
        console.log("Login Success: Token saved to Redux");
    } else {
        console.error("Token NOT found! Check nesting in image_bc5e40.png");
    }
},
  RemoveUser(state) {
    state.user = null;
    state.token = null; // Corrected: variable name should match initialState
    localStorage.removeItem("token");
  },
},
});

export const { SetUsers, RemoveUser } = authSlice.actions;
export default authSlice.reducer;
