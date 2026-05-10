// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// const API = "/api";

// // POST /api/chat/message
// // Body:     { message, sessionId, docIds }
// // Response: { sessionId, message: { id, role, content, sources, timestamp } }
// export const sendMessage = createAsyncThunk(
//   "chat/sendMessage",
//   async ({ message, sessionId, docIds }, { rejectWithValue }) => {
//     try {
//       const res = await fetch(`${API}/chat/message`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ message, sessionId, docIds }),
//       });
//       if (!res.ok) {
//         const errData = await res.json().catch(() => ({}));
//         return rejectWithValue(errData.error || `Request failed: ${res.status}`);
//       }
//       const data = await res.json();
//       return data; // { sessionId, message: { id, role, content, sources, timestamp } }
//     } catch (err) {
//       return rejectWithValue(err.message || "Failed to send message");
//     }
//   }
// );

// const chatSlice = createSlice({
//   name: "chat",
//   initialState: {
//     sessionId: null,
//     messages: [],
//     status: "idle",   // idle | loading
//     error: null,
//     inputValue: "",
//   },
//   reducers: {
//     setInputValue(state, action) {
//       state.inputValue = action.payload;
//     },
//     clearChat(state) {
//       state.sessionId = null;
//       state.messages = [];
//       state.status = "idle";
//       state.error = null;
//       state.inputValue = "";
//     },
//     addOptimisticMessage(state, action) {
//       state.messages.push(action.payload);
//     },
//     clearError(state) {
//       state.error = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(sendMessage.pending, (state) => {
//         state.status = "loading";
//         state.error = null;
//       })
//       .addCase(sendMessage.fulfilled, (state, action) => {
//         state.status = "idle";
//         state.sessionId = action.payload.sessionId;   // backend returns sessionId (not conversationId)
//         state.messages.push(action.payload.message);  // push assistant message
//         state.inputValue = "";
//       })
//       .addCase(sendMessage.rejected, (state, action) => {
//         state.status = "idle";
//         state.error = action.payload;
//         // Remove the unconfirmed optimistic user message
//         state.messages = state.messages.filter(
//           (m) => m.role !== "user" || m.confirmed
//         );
//       });
//   },
// });

// export const { setInputValue, clearChat, addOptimisticMessage, clearError } = chatSlice.actions;
// export default chatSlice.reducer;

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API = "/api";

// ── Async Thunk (API call) ────────────────────────────────────────────────────

// POST /api/chat/message
// Body:     { message, sessionId, docIds }
// Response: { sessionId, message: { id, role, content, sources, timestamp } }
export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async ({ message, sessionId, docIds }, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/chat/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, sessionId, docIds }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        return rejectWithValue(errData.error || `Request failed: ${res.status}`);
      }

      const data = await res.json();
      return data; // { sessionId, message: { id, role, content, sources, timestamp } }
    } catch (err) {
      return rejectWithValue(err.message || "Failed to send message");
    }
  }
);

// ── Slice ─────────────────────────────────────────────────────────────────────
const chatSlice = createSlice({
  name: "chat",
  initialState: {
    sessionId: null,    // session ID returned by backend
    messages: [],       // all messages in the conversation
    status: "idle",     // idle | loading
    error: null,
    inputValue: "",     // current value in the textarea
  },
  reducers: {
    // Update the textarea input value
    setInputValue(state, action) {
      state.inputValue = action.payload;
    },
    // Clear the entire chat (New Chat button)
    clearChat(state) {
      state.sessionId = null;
      state.messages = [];
      state.status = "idle";
      state.error = null;
      state.inputValue = "";
    },
    // Add user message to UI immediately before API responds (optimistic update)
    addOptimisticMessage(state, action) {
      state.messages.push(action.payload);
    },
    // Dismiss the error banner
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendMessage.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.status = "idle";
        state.sessionId = action.payload.sessionId;   // save session ID from backend
        state.messages.push(action.payload.message);  // add assistant reply
        state.inputValue = "";                        // clear input box
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.status = "idle";
        state.error = action.payload;
        // Remove the optimistic user message that was added before the request
        state.messages = state.messages.filter(
          (m) => m.role !== "user" || m.confirmed
        );
      });
  },
});

export const { setInputValue, clearChat, addOptimisticMessage, clearError } =
  chatSlice.actions;

export default chatSlice.reducer;
