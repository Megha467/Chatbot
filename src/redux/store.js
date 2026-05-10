import { configureStore } from "@reduxjs/toolkit";
import chatReducer from './slice/chat-slice';
import documentsReducer from './slice/document-slice';

export const store = configureStore({
  reducer: {
    documents: documentsReducer,
    chat: chatReducer,
  },
});
