// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// const API = "/api";

// // POST /api/documents/upload
// // Response: { success, document: { id, fileName, uploadedAt, fileSize, stats: { totalChunks, totalChars } } }
// export const uploadDocument = createAsyncThunk(
//   "documents/upload",
//   async (file, { rejectWithValue }) => {
//     try {
//       const formData = new FormData();
//       formData.append("file", file);
//       const res = await fetch(`${API}/documents/upload`, {
//         method: "POST",
//         body: formData,
//       });
//       if (!res.ok) {
//         const errData = await res.json().catch(() => ({}));
//         return rejectWithValue(errData.error || `Upload failed: ${res.status}`);
//       }
//       const data = await res.json();
//       return data.document;
//     } catch (err) {
//       return rejectWithValue(err.message || "Upload failed");
//     }
//   }
// );

// // GET /api/documents
// // Response: { documents: [...] }
// export const fetchDocuments = createAsyncThunk(
//   "documents/fetchAll",
//   async (_, { rejectWithValue }) => {
//     try {
//       const res = await fetch(`${API}/documents`);
//       if (!res.ok) {
//         const errData = await res.json().catch(() => ({}));
//         return rejectWithValue(errData.error || "Failed to fetch documents");
//       }
//       const data = await res.json();
//       return data.documents;
//     } catch (err) {
//       return rejectWithValue(err.message || "Failed to fetch documents");
//     }
//   }
// );

// // DELETE /api/documents/:id
// // Response: { success: true }
// export const deleteDocument = createAsyncThunk(
//   "documents/delete",
//   async (docId, { rejectWithValue }) => {
//     try {
//       const res = await fetch(`${API}/documents/${docId}`, { method: "DELETE" });
//       if (!res.ok) {
//         const errData = await res.json().catch(() => ({}));
//         return rejectWithValue(errData.error || "Delete failed");
//       }
//       return docId;
//     } catch (err) {
//       return rejectWithValue(err.message || "Delete failed");
//     }
//   }
// );

// const documentsSlice = createSlice({
//   name: "documents",
//   initialState: {
//     items: [],
//     uploadStatus: "idle",
//     uploadError: null,
//     loading: false,
//     selectedDocIds: [],
//   },
//   reducers: {
//     toggleDocSelection(state, action) {
//       const id = action.payload;
//       if (state.selectedDocIds.includes(id)) {
//         state.selectedDocIds = state.selectedDocIds.filter((d) => d !== id);
//       } else {
//         state.selectedDocIds.push(id);
//       }
//     },
//     clearSelection(state) {
//       state.selectedDocIds = [];
//     },
//     resetUploadStatus(state) {
//       state.uploadStatus = "idle";
//       state.uploadError = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(uploadDocument.pending, (state) => {
//         state.uploadStatus = "uploading";
//         state.uploadError = null;
//       })
//       .addCase(uploadDocument.fulfilled, (state, action) => {
//         state.uploadStatus = "success";
//         state.items.push(action.payload);
//       })
//       .addCase(uploadDocument.rejected, (state, action) => {
//         state.uploadStatus = "error";
//         state.uploadError = action.payload;
//       })
//       .addCase(fetchDocuments.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(fetchDocuments.fulfilled, (state, action) => {
//         state.loading = false;
//         state.items = action.payload;
//       })
//       .addCase(fetchDocuments.rejected, (state) => {
//         state.loading = false;
//       })
//       .addCase(deleteDocument.fulfilled, (state, action) => {
//         state.items = state.items.filter((d) => d.id !== action.payload);
//         state.selectedDocIds = state.selectedDocIds.filter((id) => id !== action.payload);
//       });
//   },
// });

// export const { toggleDocSelection, clearSelection, resetUploadStatus } = documentsSlice.actions;
// export default documentsSlice.reducer;


import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API = "/api";

// ── Async Thunks (API calls) ──────────────────────────────────────────────────

// POST /api/documents/upload
export const uploadDocument = createAsyncThunk(
  "documents/upload",
  async (file, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch(`${API}/documents/upload`, {
        method: "POST",
        body: formData,
        // Do NOT set Content-Type — browser sets it automatically for multipart
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        return rejectWithValue(errData.error || `Upload failed: ${res.status}`);
      }

      const data = await res.json();
      return data.document; // { id, fileName, uploadedAt, fileSize, stats }
    } catch (err) {
      return rejectWithValue(err.message || "Upload failed");
    }
  }
);

// GET /api/documents
export const fetchDocuments = createAsyncThunk(
  "documents/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/documents`);

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        return rejectWithValue(errData.error || "Failed to fetch documents");
      }

      const data = await res.json();
      return data.documents; // array of document objects
    } catch (err) {
      return rejectWithValue(err.message || "Failed to fetch documents");
    }
  }
);

// DELETE /api/documents/:id
export const deleteDocument = createAsyncThunk(
  "documents/delete",
  async (docId, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API}/documents/${docId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        return rejectWithValue(errData.error || "Delete failed");
      }

      return docId; // return the id to remove it from state
    } catch (err) {
      return rejectWithValue(err.message || "Delete failed");
    }
  }
);

// ── Slice ─────────────────────────────────────────────────────────────────────
const documentsSlice = createSlice({
  name: "documents",
  initialState: {
    items: [],             // list of uploaded documents
    uploadStatus: "idle",  // idle | uploading | success | error
    uploadError: null,
    loading: false,
    selectedDocIds: [],    // IDs of docs selected to filter chat
  },
  reducers: {
    // Toggle a document selected/unselected in sidebar
    toggleDocSelection(state, action) {
      const id = action.payload;
      if (state.selectedDocIds.includes(id)) {
        state.selectedDocIds = state.selectedDocIds.filter((d) => d !== id);
      } else {
        state.selectedDocIds.push(id);
      }
    },
    // Clear all selected documents
    clearSelection(state) {
      state.selectedDocIds = [];
    },
    // Reset upload status back to idle (called before each new upload)
    resetUploadStatus(state) {
      state.uploadStatus = "idle";
      state.uploadError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // uploadDocument
      .addCase(uploadDocument.pending, (state) => {
        state.uploadStatus = "uploading";
        state.uploadError = null;
      })
      .addCase(uploadDocument.fulfilled, (state, action) => {
        state.uploadStatus = "success";
        state.items.push(action.payload);
      })
      .addCase(uploadDocument.rejected, (state, action) => {
        state.uploadStatus = "error";
        state.uploadError = action.payload;
      })

      // fetchDocuments
      .addCase(fetchDocuments.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchDocuments.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchDocuments.rejected, (state) => {
        state.loading = false;
      })

      // deleteDocument
      .addCase(deleteDocument.fulfilled, (state, action) => {
        state.items = state.items.filter((d) => d.id !== action.payload);
        state.selectedDocIds = state.selectedDocIds.filter(
          (id) => id !== action.payload
        );
      });
  },
});

export const { toggleDocSelection, clearSelection, resetUploadStatus } =
  documentsSlice.actions;

export default documentsSlice.reducer;
