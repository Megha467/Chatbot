// import { useState, useEffect, useRef } from "react";
// import ReactMarkdown from "react-markdown";
// import { useDispatch, useSelector } from "react-redux";
// import { useDropzone } from "react-dropzone";
// import { useDropzone } from "react-dropzone";
// // ─── Dummy Data ───────────────────────────────────────────────────────────────
// const DUMMY_DOCS = {
//   uploadStatus: "idle",
//   uploadError: null,
//   selectedDocIds: [],
//   stats: { totalDocuments: 2, totalVectors: 47 },
//   items: [
//     {
//       id: "doc-001",
//       fileName: "machine-learning-paper.pdf",
//       fileSize: 1242880,
//       uploadedAt: "2025-01-01T10:00:00.000Z",
//       stats: { totalChunks: 28 },
//     },
//     {
//       id: "doc-002",
//       fileName: "project-requirements.docx",
//       fileSize: 348160,
//       uploadedAt: "2025-01-01T11:00:00.000Z",
//       stats: { totalChunks: 19 },
//     },
//   ],
// };

// const DUMMY_CHAT = {
//   conversationId: "sess-abc123",
//   status: "idle",
//   error: null,
//   inputValue: "",
//   messages: [
//     {
//       id: "msg-001",
//       role: "user",
//       content: "What are the main conclusions of this paper?",
//       timestamp: "2025-01-01T10:05:00.000Z",
//     },
//     {
//       id: "msg-002",
//       role: "assistant",
//       content:
//         "Based on the uploaded documents, the main conclusions are:\n\n1. **Neural networks** outperform traditional ML models on large datasets by up to **23%** accuracy.\n2. The proposed architecture reduces training time by **40%** without sacrificing accuracy.\n3. Transfer learning is recommended for datasets with fewer than **10,000 samples**.\n\nThe paper also suggests that **data augmentation** remains the single most impactful preprocessing step across all tested scenarios.",
//       sources: [
//         {
//           docId: "doc-001",
//           fileName: "machine-learning-paper.pdf",
//           chunkIndex: 14,
//           score: 0.91,
//           excerpt:
//             "The experimental results demonstrate that the proposed neural architecture achieves state-of-the-art performance across all benchmark datasets, with a 23% improvement over baseline models...",
//         },
//         {
//           docId: "doc-001",
//           fileName: "machine-learning-paper.pdf",
//           chunkIndex: 21,
//           score: 0.76,
//           excerpt:
//             "Transfer learning was found to be particularly effective in low-data regimes, consistently outperforming models trained from scratch when fewer than 10,000 training samples were available...",
//         },
//       ],
//       timestamp: "2025-01-01T10:05:08.000Z",
//     },
//     {
//       id: "msg-003",
//       role: "user",
//       content: "What methodology did they use?",
//       timestamp: "2025-01-01T10:06:00.000Z",
//     },
//     {
//       id: "msg-004",
//       role: "assistant",
//       content:
//         "The researchers used a **mixed-methods approach** combining:\n\n- `Supervised learning` with cross-validation (k=10)\n- Ablation studies to isolate component contributions\n- Statistical significance testing (p < 0.05)\n\nAll experiments were run on an NVIDIA A100 GPU cluster over **72 hours** of compute time.",
//       sources: [
//         {
//           docId: "doc-001",
//           fileName: "machine-learning-paper.pdf",
//           chunkIndex: 7,
//           score: 0.88,
//           excerpt:
//             "We employed a rigorous 10-fold cross-validation strategy across all experiments, ensuring statistical robustness. Each configuration was tested three times and results averaged...",
//         },
//       ],
//       timestamp: "2025-01-01T10:06:05.000Z",
//     },
//   ],
// };

// // ─── Icons ────────────────────────────────────────────────────────────────────
// const Icon = {
//   Send: () => (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
//       <line x1="22" y1="2" x2="11" y2="13"></line>
//       <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
//     </svg>
//   ),
//   File: () => (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
//       <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
//       <polyline points="13 2 13 9 20 9"></polyline>
//     </svg>
//   ),
//   Trash: () => (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
//       <polyline points="3 6 5 6 21 6"></polyline>
//       <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
//     </svg>
//   ),
//   Upload: () => (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
//       <polyline points="16 16 12 12 8 16"></polyline>
//       <line x1="12" y1="12" x2="12" y2="21"></line>
//       <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"></path>
//     </svg>
//   ),
//   Bot: () => (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
//       <rect x="3" y="11" width="18" height="10" rx="2"></rect>
//       <circle cx="12" cy="5" r="2"></circle>
//       <path d="M12 7v4"></path>
//       <line x1="8" y1="16" x2="8" y2="16"></line>
//       <line x1="16" y1="16" x2="16" y2="16"></line>
//     </svg>
//   ),
//   User: () => (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
//       <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
//       <circle cx="12" cy="7" r="4"></circle>
//     </svg>
//   ),
//   Plus: () => (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
//       <line x1="12" y1="5" x2="12" y2="19"></line>
//       <line x1="5" y1="12" x2="19" y2="12"></line>
//     </svg>
//   ),
//   Link: () => (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 11, height: 11 }}>
//       <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
//       <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
//     </svg>
//   ),
//   X: () => (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
//       <line x1="18" y1="6" x2="6" y2="18"></line>
//       <line x1="6" y1="6" x2="18" y2="18"></line>
//     </svg>
//   ),
// };

// // ─── Source Card ──────────────────────────────────────────────────────────────
// function SourceCard({ source, index }) {
//   const [expanded, setExpanded] = useState(false);
//   return (
//     <div
//       onClick={() => setExpanded(!expanded)}
//       style={{
//         background: "rgba(99,102,241,0.08)",
//         border: "1px solid rgba(99,102,241,0.25)",
//         borderRadius: "8px",
//         padding: "8px 12px",
//         cursor: "pointer",
//         transition: "all 0.2s",
//         fontSize: "12px",
//       }}
//     >
//       <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#a5b4fc" }}>
//         <Icon.Link />
//         <span style={{ fontWeight: 600 }}>Source {index + 1}</span>
//         <span style={{ color: "#6b7280", fontFamily: "monospace" }}>{source.fileName}</span>
//         <span style={{
//           marginLeft: "auto",
//           background: "rgba(99,102,241,0.2)",
//           color: "#818cf8",
//           padding: "1px 6px",
//           borderRadius: "4px",
//           fontSize: "11px",
//         }}>
//           {Math.round(source.score * 100)}% match
//         </span>
//       </div>
//       {expanded && (
//         <p style={{ marginTop: "8px", color: "#9ca3af", lineHeight: 1.5, borderTop: "1px solid rgba(99,102,241,0.15)", paddingTop: "8px" }}>
//           {source.excerpt}
//         </p>
//       )}
//     </div>
//   );
// }

// // ─── Message Bubble ───────────────────────────────────────────────────────────
// function MessageBubble({ msg }) {
//   const isUser = msg.role === "user";
//   return (
//     <div style={{
//       display: "flex", flexDirection: "column",
//       alignItems: isUser ? "flex-end" : "flex-start",
//       gap: "8px",
//       animation: "fadeUp 0.3s ease",
//     }}>
//       <div style={{
//         display: "flex", alignItems: "flex-start", gap: "10px",
//         maxWidth: "85%",
//         flexDirection: isUser ? "row-reverse" : "row",
//       }}>
//         {/* Avatar */}
//         <div style={{
//           width: "34px", height: "34px", borderRadius: "50%",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           flexShrink: 0,
//           background: isUser
//             ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
//             : "linear-gradient(135deg, #0f172a, #1e293b)",
//           border: isUser ? "none" : "1px solid rgba(99,102,241,0.4)",
//           color: isUser ? "white" : "#a5b4fc",
//         }}>
//           {isUser ? <Icon.User /> : <Icon.Bot />}
//         </div>

//         {/* Bubble */}
//         <div style={{
//           padding: "12px 16px",
//           borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
//           background: isUser
//             ? "linear-gradient(135deg, #6366f1, #4f46e5)"
//             : "rgba(15,23,42,0.9)",
//           border: isUser ? "none" : "1px solid rgba(99,102,241,0.2)",
//           color: isUser ? "white" : "#e2e8f0",
//           lineHeight: 1.6, fontSize: "14px",
//           boxShadow: isUser
//             ? "0 4px 20px rgba(99,102,241,0.3)"
//             : "0 2px 12px rgba(0,0,0,0.3)",
//         }}>
//           {isUser ? (
//             <p style={{ margin: 0 }}>{msg.content}</p>
//           ) : (
//             <div className="markdown-body">
//               <ReactMarkdown>{msg.content}</ReactMarkdown>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Sources */}
//       {!isUser && msg.sources && msg.sources.length > 0 && (
//         <div style={{ marginLeft: "44px", width: "calc(85% - 44px)", display: "flex", flexDirection: "column", gap: "6px" }}>
//           <span style={{ fontSize: "11px", color: "#6b7280", letterSpacing: "0.05em", textTransform: "uppercase" }}>
//             Retrieved from {msg.sources.length} source{msg.sources.length > 1 ? "s" : ""}
//           </span>
//           {msg.sources.map((s, i) => <SourceCard key={i} source={s} index={i} />)}
//         </div>
//       )}

//       <span style={{
//         fontSize: "11px", color: "#374151",
//         marginLeft: isUser ? 0 : "44px",
//         marginRight: isUser ? "44px" : 0,
//       }}>
//         {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
//       </span>
//     </div>
//   );
// }

// // ─── Typing Indicator ─────────────────────────────────────────────────────────
// function TypingIndicator() {
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//       <div style={{
//         width: "34px", height: "34px", borderRadius: "50%",
//         display: "flex", alignItems: "center", justifyContent: "center",
//         background: "linear-gradient(135deg, #0f172a, #1e293b)",
//         border: "1px solid rgba(99,102,241,0.4)",
//         color: "#a5b4fc", flexShrink: 0,
//       }}>
//         <Icon.Bot />
//       </div>
//       <div style={{
//         padding: "12px 18px",
//         borderRadius: "18px 18px 18px 4px",
//         background: "rgba(15,23,42,0.9)",
//         border: "1px solid rgba(99,102,241,0.2)",
//         display: "flex", gap: "5px", alignItems: "center",
//       }}>
//         {[0, 1, 2].map((i) => (
//           <div key={i} style={{
//             width: "7px", height: "7px", borderRadius: "50%",
//             background: "#6366f1",
//             animation: `bounce 1.2s ease infinite ${i * 0.2}s`,
//           }} />
//         ))}
//       </div>
//     </div>
//   );
// }

// // ─── Upload Zone ──────────────────────────────────────────────────────────────
// function UploadZone({ onUpload, uploading, uploadError, uploadStatus }) {
//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     accept: {
//       "application/pdf": [".pdf"],
//       "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
//       "text/plain": [".txt"],
//       "text/markdown": [".md"],
//     },
//     maxFiles: 1,
//     onDrop: (accepted) => accepted[0] && onUpload(accepted[0]),
//   });

//   return (
//     <div
//       {...getRootProps()}
//       style={{
//         border: `2px dashed ${isDragActive ? "#6366f1" : "rgba(99,102,241,0.3)"}`,
//         borderRadius: "12px",
//         padding: "24px 16px",
//         textAlign: "center",
//         cursor: "pointer",
//         transition: "all 0.2s",
//         background: isDragActive ? "rgba(99,102,241,0.08)" : "rgba(15,23,42,0.5)",
//       }}
//     >
//       <input {...getInputProps()} />
//       <div style={{ color: uploading ? "#6366f1" : "#a5b4fc", marginBottom: "8px", display: "flex", justifyContent: "center" }}>
//         {uploading ? (
//           <div style={{ width: "24px", height: "24px", border: "2px solid #6366f1", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
//         ) : (
//           <Icon.Upload />
//         )}
//       </div>
//       <p style={{ margin: 0, fontSize: "13px", color: "#6b7280" }}>
//         {uploading ? "Processing…" : isDragActive ? "Drop to upload" : "PDF, DOCX, TXT · drag or click"}
//       </p>
//       {uploadStatus === "success" && (
//         <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#34d399" }}>✓ Indexed!</p>
//       )}
//       {uploadError && (
//         <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#f87171" }}>{uploadError}</p>
//       )}
//     </div>
//   );
// }

// // ─── Doc Item ─────────────────────────────────────────────────────────────────
// function DocItem({ doc, selected, onToggle, onDelete }) {
//   return (
//     <div
//       onClick={onToggle}
//       style={{
//         display: "flex", alignItems: "center", gap: "8px",
//         padding: "8px 10px", borderRadius: "8px",
//         background: selected ? "rgba(99,102,241,0.15)" : "rgba(15,23,42,0.5)",
//         border: `1px solid ${selected ? "rgba(99,102,241,0.5)" : "rgba(255,255,255,0.05)"}`,
//         cursor: "pointer", transition: "all 0.15s", fontSize: "12px",
//       }}
//     >
//       <div style={{ color: selected ? "#818cf8" : "#4b5563", flexShrink: 0 }}>
//         <Icon.File />
//       </div>
//       <div style={{ flex: 1, overflow: "hidden" }}>
//         <p style={{ margin: 0, color: selected ? "#e2e8f0" : "#9ca3af", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
//           {doc.fileName}
//         </p>
//         <p style={{ margin: 0, color: "#4b5563", fontSize: "11px" }}>
//           {doc.stats?.totalChunks} chunks · {formatBytes(doc.fileSize)}
//         </p>
//       </div>
//       <button
//         onClick={(e) => { e.stopPropagation(); onDelete(doc.id); }}
//         style={{ background: "none", border: "none", cursor: "pointer", color: "#4b5563", padding: "2px", borderRadius: "4px", display: "flex", alignItems: "center" }}
//         onMouseOver={(e) => (e.currentTarget.style.color = "#f87171")}
//         onMouseOut={(e) => (e.currentTarget.style.color = "#4b5563")}
//       >
//         <Icon.Trash />
//       </button>
//     </div>
//   );
// }

// function formatBytes(bytes) {
//   if (!bytes) return "";
//   if (bytes < 1024) return `${bytes}B`;
//   if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
//   return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
// }

// // ─── Main App ─────────────────────────────────────────────────────────────────
// export default function App() {
//   // ── Local state (replaces Redux for dummy preview) ──────────────────────────
//   const [docs, setDocs] = useState(DUMMY_DOCS);
//   const [chat, setChat] = useState(DUMMY_CHAT);
//   const [inputValue, setInputValue] = useState("");

//   const messagesEndRef = useRef(null);
//   const textareaRef = useRef(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [chat.messages, chat.status]);

//   // ── Dummy handlers ──────────────────────────────────────────────────────────
//   const handleUpload = (file) => {
//     // Simulate upload + indexing delay
//     setDocs((d) => ({ ...d, uploadStatus: "uploading" }));
//     setTimeout(() => {
//       const newDoc = {
//         id: `doc-${Date.now()}`,
//         fileName: file.name,
//         fileSize: file.size,
//         uploadedAt: new Date().toISOString(),
//         stats: { totalChunks: Math.floor(Math.random() * 30) + 5 },
//       };
//       setDocs((d) => ({
//         ...d,
//         uploadStatus: "success",
//         items: [...d.items, newDoc],
//         stats: { totalDocuments: d.items.length + 1, totalVectors: d.stats.totalVectors + newDoc.stats.totalChunks },
//       }));
//       // Reset status after 2s
//       setTimeout(() => setDocs((d) => ({ ...d, uploadStatus: "idle" })), 2000);
//     }, 1800);
//   };

//   const handleToggleDoc = (id) => {
//     setDocs((d) => ({
//       ...d,
//       selectedDocIds: d.selectedDocIds.includes(id)
//         ? d.selectedDocIds.filter((x) => x !== id)
//         : [...d.selectedDocIds, id],
//     }));
//   };

//   const handleDeleteDoc = (id) => {
//     setDocs((d) => ({
//       ...d,
//       items: d.items.filter((doc) => doc.id !== id),
//       selectedDocIds: d.selectedDocIds.filter((x) => x !== id),
//       stats: { ...d.stats, totalDocuments: d.stats.totalDocuments - 1 },
//     }));
//   };

//   const handleClearChat = () => {
//     setChat({ ...DUMMY_CHAT, messages: [], conversationId: null });
//     setInputValue("");
//   };

//   const handleSend = () => {
//     const msg = inputValue.trim();
//     if (!msg || chat.status === "loading") return;

//     // Add user message
//     const userMsg = {
//       id: `msg-${Date.now()}`,
//       role: "user",
//       content: msg,
//       timestamp: new Date().toISOString(),
//     };

//     setChat((c) => ({ ...c, messages: [...c.messages, userMsg], status: "loading" }));
//     setInputValue("");

//     // Simulate AI response after delay
//     setTimeout(() => {
//       const botMsg = {
//         id: `msg-${Date.now() + 1}`,
//         role: "assistant",
//         content: `This is a **dummy response** to: *"${msg}"*\n\nOnce connected to the backend, real RAG answers with retrieved context will appear here.\n\n- Source retrieval ✓\n- ChromaDB vector search ✓\n- LLM generation ✓`,
//         sources: [
//           {
//             docId: docs.items[0]?.id,
//             fileName: docs.items[0]?.fileName || "document.pdf",
//             chunkIndex: 3,
//             score: 0.84,
//             excerpt: "This is a placeholder excerpt from the most relevant chunk retrieved by ChromaDB similarity search...",
//           },
//         ],
//         timestamp: new Date().toISOString(),
//       };
//       setChat((c) => ({ ...c, messages: [...c.messages, botMsg], status: "idle" }));
//     }, 1800);
//   };

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleSend();
//     }
//   };

//   // ── Render ──────────────────────────────────────────────────────────────────
//   return (
//     <>
//       <style>{`
//         * { box-sizing: border-box; margin: 0; padding: 0; }
//         body { background: #020617; font-family: 'Inter', system-ui, sans-serif; }
//         @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
//         @keyframes bounce { 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1); } }
//         @keyframes spin { to { transform: rotate(360deg); } }
//         .markdown-body p { margin: 0 0 8px; }
//         .markdown-body p:last-child { margin-bottom: 0; }
//         .markdown-body pre { background: rgba(0,0,0,0.4); border: 1px solid rgba(99,102,241,0.2); border-radius: 6px; padding: 12px; overflow-x: auto; margin: 8px 0; }
//         .markdown-body code { font-family: monospace; font-size: 13px; }
//         .markdown-body :not(pre) > code { background: rgba(99,102,241,0.15); padding: 1px 5px; border-radius: 3px; color: #a5b4fc; }
//         .markdown-body ul, .markdown-body ol { padding-left: 20px; margin: 6px 0; }
//         .markdown-body li { margin: 3px 0; }
//         .markdown-body strong { color: #c7d2fe; }
//         .markdown-body em { color: #a5b4fc; }
//         .markdown-body h1,.markdown-body h2,.markdown-body h3 { color: #e2e8f0; margin: 12px 0 6px; }
//         ::-webkit-scrollbar { width: 4px; }
//         ::-webkit-scrollbar-track { background: transparent; }
//         ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.3); border-radius: 2px; }
//         textarea:focus { outline: none; }
//       `}</style>

//       <div style={{ display: "flex", height: "100vh", background: "#020617", color: "#e2e8f0" }}>

//         {/* ── Sidebar ─────────────────────────────────────────────────────────── */}
//         <aside style={{
//           width: "300px", flexShrink: 0,
//           borderRight: "1px solid rgba(99,102,241,0.15)",
//           display: "flex", flexDirection: "column",
//           background: "rgba(8,16,32,0.9)",
//         }}>
//           {/* Logo */}
//           <div style={{ padding: "20px", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>
//             <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
//               <div style={{
//                 width: "36px", height: "36px", borderRadius: "10px",
//                 background: "linear-gradient(135deg, #6366f1, #4f46e5)",
//                 display: "flex", alignItems: "center", justifyContent: "center",
//                 boxShadow: "0 4px 12px rgba(99,102,241,0.4)", color: "white",
//               }}>
//                 <Icon.Bot />
//               </div>
//               <div>
//                 <h1 style={{ fontSize: "16px", fontWeight: 700 }}>RAG Chat</h1>
//                 <p style={{ fontSize: "11px", color: "#4b5563" }}>Document Intelligence</p>
//               </div>
//             </div>
//           </div>

//           {/* Upload zone */}
//           <div style={{ padding: "16px", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>
//             <p style={{ fontSize: "11px", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "10px" }}>
//               Upload Document
//             </p>
//             <UploadZone
//               onUpload={handleUpload}
//               uploading={docs.uploadStatus === "uploading"}
//               uploadError={docs.uploadError}
//               uploadStatus={docs.uploadStatus}
//             />
//           </div>

//           {/* Document list */}
//           <div style={{ flex: 1, overflow: "auto", padding: "16px" }}>
//             <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
//               <p style={{ fontSize: "11px", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>
//                 Documents ({docs.items.length})
//               </p>
//               {docs.selectedDocIds.length > 0 && (
//                 <button
//                   onClick={() => setDocs((d) => ({ ...d, selectedDocIds: [] }))}
//                   style={{ fontSize: "11px", color: "#818cf8", background: "none", border: "none", cursor: "pointer" }}
//                 >
//                   Clear filter
//                 </button>
//               )}
//             </div>

//             {docs.items.length === 0 ? (
//               <p style={{ fontSize: "13px", color: "#374151", textAlign: "center", marginTop: "20px" }}>
//                 No documents yet.<br />Upload to get started.
//               </p>
//             ) : (
//               <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
//                 {docs.items.map((doc) => (
//                   <DocItem
//                     key={doc.id}
//                     doc={doc}
//                     selected={docs.selectedDocIds.includes(doc.id)}
//                     onToggle={() => handleToggleDoc(doc.id)}
//                     onDelete={handleDeleteDoc}
//                   />
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Stats */}
//           {docs.stats && (
//             <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(99,102,241,0.1)", display: "flex", gap: "20px" }}>
//               <div style={{ textAlign: "center" }}>
//                 <p style={{ fontSize: "18px", fontWeight: 700, color: "#818cf8" }}>{docs.stats.totalDocuments}</p>
//                 <p style={{ fontSize: "10px", color: "#4b5563" }}>docs</p>
//               </div>
//               <div style={{ textAlign: "center" }}>
//                 <p style={{ fontSize: "18px", fontWeight: 700, color: "#818cf8" }}>{docs.stats.totalVectors}</p>
//                 <p style={{ fontSize: "10px", color: "#4b5563" }}>vectors</p>
//               </div>
//             </div>
//           )}
//         </aside>

//         {/* ── Main Chat ────────────────────────────────────────────────────────── */}
//         <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
//           {/* Top bar */}
//           <div style={{
//             padding: "14px 24px",
//             borderBottom: "1px solid rgba(99,102,241,0.1)",
//             display: "flex", alignItems: "center", justifyContent: "space-between",
//             background: "rgba(8,16,32,0.7)",
//           }}>
//             <div>
//               <h2 style={{ fontSize: "15px", fontWeight: 600 }}>
//                 {docs.selectedDocIds.length > 0
//                   ? `Searching ${docs.selectedDocIds.length} selected doc${docs.selectedDocIds.length > 1 ? "s" : ""}`
//                   : "Searching all documents"}
//               </h2>
//               <p style={{ fontSize: "12px", color: "#4b5563" }}>
//                 {chat.conversationId ? `Session: ${chat.conversationId.slice(0, 8)}…` : "New session"}
//               </p>
//             </div>
//             <button
//               onClick={handleClearChat}
//               style={{
//                 padding: "6px 14px", borderRadius: "8px",
//                 border: "1px solid rgba(99,102,241,0.3)",
//                 background: "rgba(99,102,241,0.08)", color: "#a5b4fc",
//                 fontSize: "13px", cursor: "pointer",
//                 display: "flex", alignItems: "center", gap: "6px",
//               }}
//               onMouseOver={(e) => (e.currentTarget.style.background = "rgba(99,102,241,0.18)")}
//               onMouseOut={(e) => (e.currentTarget.style.background = "rgba(99,102,241,0.08)")}
//             >
//               <Icon.Plus /> New Chat
//             </button>
//           </div>

//           {/* Messages */}
//           <div style={{ flex: 1, overflow: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
//             {chat.messages.length === 0 && (
//               <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: "16px" }}>
//                 <div style={{
//                   width: "64px", height: "64px", borderRadius: "16px",
//                   background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(79,70,229,0.1))",
//                   border: "1px solid rgba(99,102,241,0.3)",
//                   display: "flex", alignItems: "center", justifyContent: "center", color: "#6366f1",
//                 }}>
//                   <Icon.Bot />
//                 </div>
//                 <div>
//                   <p style={{ fontSize: "18px", fontWeight: 600, color: "#e2e8f0", marginBottom: "8px" }}>Ask about your documents</p>
//                   <p style={{ fontSize: "14px", color: "#4b5563", maxWidth: "360px" }}>
//                     Upload PDFs, Word docs, or text files — then ask questions and get AI answers with cited sources.
//                   </p>
//                 </div>
//                 <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", maxWidth: "500px" }}>
//                   {["Summarize the key points", "What are the main conclusions?", "List all mentioned dates", "Explain the methodology"].map((q) => (
//                     <button
//                       key={q}
//                       onClick={() => { setInputValue(q); textareaRef.current?.focus(); }}
//                       style={{
//                         padding: "8px 14px", borderRadius: "20px",
//                         border: "1px solid rgba(99,102,241,0.25)",
//                         background: "rgba(99,102,241,0.08)", color: "#818cf8",
//                         fontSize: "13px", cursor: "pointer",
//                       }}
//                       onMouseOver={(e) => (e.currentTarget.style.background = "rgba(99,102,241,0.15)")}
//                       onMouseOut={(e) => (e.currentTarget.style.background = "rgba(99,102,241,0.08)")}
//                     >
//                       {q}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {chat.messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)}
//             {chat.status === "loading" && <TypingIndicator />}

//             {chat.error && (
//               <div style={{
//                 padding: "12px 16px", borderRadius: "10px",
//                 background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
//                 color: "#fca5a5", fontSize: "14px",
//                 display: "flex", alignItems: "center", justifyContent: "space-between",
//               }}>
//                 <span>⚠ {chat.error}</span>
//                 <button
//                   onClick={() => setChat((c) => ({ ...c, error: null }))}
//                   style={{ background: "none", border: "none", color: "#fca5a5", cursor: "pointer" }}
//                 >
//                   <Icon.X />
//                 </button>
//               </div>
//             )}

//             <div ref={messagesEndRef} />
//           </div>

//           {/* Input bar */}
//           <div style={{ padding: "16px 24px", borderTop: "1px solid rgba(99,102,241,0.1)", background: "rgba(8,16,32,0.8)" }}>
//             <div style={{
//               display: "flex", gap: "12px", alignItems: "flex-end",
//               background: "rgba(15,23,42,0.9)",
//               border: "1px solid rgba(99,102,241,0.3)",
//               borderRadius: "14px", padding: "10px 14px",
//               boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
//             }}>
//               <textarea
//                 ref={textareaRef}
//                 value={inputValue}
//                 onChange={(e) => setInputValue(e.target.value)}
//                 onKeyDown={handleKeyDown}
//                 placeholder={docs.items.length === 0 ? "Upload a document first…" : "Ask a question about your documents…"}
//                 disabled={docs.items.length === 0 || chat.status === "loading"}
//                 rows={1}
//                 style={{
//                   flex: 1, background: "none", border: "none",
//                   color: "#e2e8f0", fontSize: "14px",
//                   resize: "none", lineHeight: 1.5,
//                   maxHeight: "120px", overflowY: "auto",
//                   fontFamily: "inherit", outline: "none",
//                 }}
//               />
//               <button
//                 onClick={handleSend}
//                 disabled={!inputValue.trim() || docs.items.length === 0 || chat.status === "loading"}
//                 style={{
//                   width: "36px", height: "36px", borderRadius: "10px",
//                   background: inputValue.trim() && docs.items.length > 0
//                     ? "linear-gradient(135deg, #6366f1, #4f46e5)"
//                     : "rgba(99,102,241,0.15)",
//                   border: "none",
//                   cursor: inputValue.trim() ? "pointer" : "not-allowed",
//                   color: inputValue.trim() ? "white" : "#374151",
//                   display: "flex", alignItems: "center", justifyContent: "center",
//                   flexShrink: 0, transition: "all 0.2s",
//                 }}
//               >
//                 <Icon.Send />
//               </button>
//             </div>
//             <p style={{ textAlign: "center", fontSize: "11px", color: "#374151", marginTop: "8px" }}>
//               Enter to send · Shift+Enter for new line
//               {docs.selectedDocIds.length > 0 ? ` · Filtering ${docs.selectedDocIds.length} doc(s)` : ""}
//             </p>
//           </div>
//         </main>
//       </div>
//     </>
//   );
// }


import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import ReactMarkdown from "react-markdown";
import { useDropzone } from "react-dropzone";
import {
  uploadDocument,
  fetchDocuments,
  deleteDocument,
  toggleDocSelection,
  clearSelection,
  resetUploadStatus,
} from "./redux/slice/document-slice";
import {
  sendMessage,
  addOptimisticMessage,
  clearChat,
  setInputValue,
  clearError,
} from "./redux/slice/chat-slice";

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = {
  Send: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  ),
  File: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
      <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><polyline points="13 2 13 9 20 9" />
    </svg>
  ),
  Trash: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
      <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  ),
  Upload: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
      <polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
    </svg>
  ),
  Bot: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
      <rect x="3" y="11" width="18" height="10" rx="2" /><circle cx="12" cy="5" r="2" /><path d="M12 7v4" /><line x1="8" y1="16" x2="8" y2="16" /><line x1="16" y1="16" x2="16" y2="16" />
    </svg>
  ),
  User: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Plus: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Link: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 11, height: 11 }}>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  X: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatBytes(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
}

// ─── Source Card ──────────────────────────────────────────────────────────────
function SourceCard({ source, index }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      onClick={() => setExpanded(!expanded)}
      style={{
        background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.25)",
        borderRadius: "8px", padding: "8px 12px", cursor: "pointer",
        transition: "all 0.2s", fontSize: "12px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#a5b4fc" }}>
        <Icon.Link />
        <span style={{ fontWeight: 600 }}>Source {index + 1}</span>
        <span style={{ color: "#6b7280", fontFamily: "monospace" }}>{source.fileName}</span>
        {source.score !== null && (
          <span style={{ marginLeft: "auto", background: "rgba(99,102,241,0.2)", color: "#818cf8", padding: "1px 6px", borderRadius: "4px", fontSize: "11px" }}>
            {Math.round(source.score * 100)}% match
          </span>
        )}
      </div>
      {expanded && (
        <p style={{ marginTop: "8px", color: "#9ca3af", lineHeight: 1.5, borderTop: "1px solid rgba(99,102,241,0.15)", paddingTop: "8px" }}>
          {source.excerpt}
        </p>
      )}
    </div>
  );
}

// ─── Message Bubble ───────────────────────────────────────────────────────────
function MessageBubble({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: isUser ? "flex-end" : "flex-start", gap: "8px", animation: "fadeUp 0.3s ease" }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", maxWidth: "85%", flexDirection: isUser ? "row-reverse" : "row" }}>
        <div style={{
          width: "34px", height: "34px", borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          background: isUser ? "linear-gradient(135deg, #6366f1, #8b5cf6)" : "linear-gradient(135deg, #0f172a, #1e293b)",
          border: isUser ? "none" : "1px solid rgba(99,102,241,0.4)",
          color: isUser ? "white" : "#a5b4fc",
        }}>
          {isUser ? <Icon.User /> : <Icon.Bot />}
        </div>
        <div style={{
          padding: "12px 16px",
          borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
          background: isUser ? "linear-gradient(135deg, #6366f1, #4f46e5)" : "rgba(15,23,42,0.9)",
          border: isUser ? "none" : "1px solid rgba(99,102,241,0.2)",
          color: isUser ? "white" : "#e2e8f0", lineHeight: 1.6, fontSize: "14px",
          boxShadow: isUser ? "0 4px 20px rgba(99,102,241,0.3)" : "0 2px 12px rgba(0,0,0,0.3)",
        }}>
          {isUser ? (
            <p style={{ margin: 0 }}>{msg.content}</p>
          ) : (
            <div className="markdown-body">
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>

      {/* Sources — matches backend: sources: [{ index, docId, fileName, excerpt, score }] */}
      {!isUser && msg.sources && msg.sources.length > 0 && (
        <div style={{ marginLeft: "44px", width: "calc(85% - 44px)", display: "flex", flexDirection: "column", gap: "6px" }}>
          <span style={{ fontSize: "11px", color: "#6b7280", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Retrieved from {msg.sources.length} source{msg.sources.length > 1 ? "s" : ""}
          </span>
          {msg.sources.map((s, i) => <SourceCard key={i} source={s} index={i} />)}
        </div>
      )}

      <span style={{ fontSize: "11px", color: "#374151", marginLeft: isUser ? 0 : "44px", marginRight: isUser ? "44px" : 0 }}>
        {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </span>
    </div>
  );
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <div style={{
        width: "34px", height: "34px", borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        border: "1px solid rgba(99,102,241,0.4)", color: "#a5b4fc", flexShrink: 0,
      }}>
        <Icon.Bot />
      </div>
      <div style={{
        padding: "12px 18px", borderRadius: "18px 18px 18px 4px",
        background: "rgba(15,23,42,0.9)", border: "1px solid rgba(99,102,241,0.2)",
        display: "flex", gap: "5px", alignItems: "center",
      }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{
            width: "7px", height: "7px", borderRadius: "50%", background: "#6366f1",
            animation: `bounce 1.2s ease infinite ${i * 0.2}s`,
          }} />
        ))}
      </div>
    </div>
  );
}

// ─── Upload Zone ──────────────────────────────────────────────────────────────
function UploadZone({ onUpload, uploading, uploadError, uploadStatus }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "text/plain": [".txt"],
      "text/markdown": [".md"],
    },
    maxFiles: 1,
    onDrop: (accepted) => accepted[0] && onUpload(accepted[0]),
  });

  return (
    <div
      {...getRootProps()}
      style={{
        border: `2px dashed ${isDragActive ? "#6366f1" : "rgba(99,102,241,0.3)"}`,
        borderRadius: "12px", padding: "24px 16px", textAlign: "center",
        cursor: "pointer", transition: "all 0.2s",
        background: isDragActive ? "rgba(99,102,241,0.08)" : "rgba(15,23,42,0.5)",
      }}
    >
      <input {...getInputProps()} />
      <div style={{ color: uploading ? "#6366f1" : "#a5b4fc", marginBottom: "8px", display: "flex", justifyContent: "center" }}>
        {uploading
          ? <div style={{ width: "24px", height: "24px", border: "2px solid #6366f1", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
          : <Icon.Upload />}
      </div>
      <p style={{ margin: 0, fontSize: "13px", color: "#6b7280" }}>
        {uploading ? "Processing…" : isDragActive ? "Drop to upload" : "PDF, DOCX, TXT · drag or click"}
      </p>
      {uploadStatus === "success" && <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#34d399" }}>✓ Indexed!</p>}
      {uploadError && <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#f87171" }}>{uploadError}</p>}
    </div>
  );
}

// ─── Doc Item ─────────────────────────────────────────────────────────────────
function DocItem({ doc, selected, onToggle, onDelete }) {
  return (
    <div
      onClick={onToggle}
      style={{
        display: "flex", alignItems: "center", gap: "8px",
        padding: "8px 10px", borderRadius: "8px",
        background: selected ? "rgba(99,102,241,0.15)" : "rgba(15,23,42,0.5)",
        border: `1px solid ${selected ? "rgba(99,102,241,0.5)" : "rgba(255,255,255,0.05)"}`,
        cursor: "pointer", transition: "all 0.15s", fontSize: "12px",
      }}
    >
      <div style={{ color: selected ? "#818cf8" : "#4b5563", flexShrink: 0 }}><Icon.File /></div>
      <div style={{ flex: 1, overflow: "hidden" }}>
        <p style={{ margin: 0, color: selected ? "#e2e8f0" : "#9ca3af", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {doc.fileName}
        </p>
        <p style={{ margin: 0, color: "#4b5563", fontSize: "11px" }}>
          {doc.stats?.totalChunks} chunks · {formatBytes(doc.fileSize)}
        </p>
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); onDelete(doc.id); }}
        style={{ background: "none", border: "none", cursor: "pointer", color: "#4b5563", padding: "2px", borderRadius: "4px", display: "flex", alignItems: "center" }}
        onMouseOver={(e) => (e.currentTarget.style.color = "#f87171")}
        onMouseOut={(e) => (e.currentTarget.style.color = "#4b5563")}
      >
        <Icon.Trash />
      </button>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const dispatch = useDispatch();
  const docs = useSelector((s) => s.documents);
  const chat = useSelector((s) => s.chat);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Fetch existing documents when app loads
  useEffect(() => {
    dispatch(fetchDocuments());
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat.messages, chat.status]);

  const handleUpload = (file) => {
    dispatch(resetUploadStatus());
    dispatch(uploadDocument(file));
  };

  const handleSend = () => {
    const msg = chat.inputValue.trim();
    if (!msg || chat.status === "loading") return;

    // Optimistically add user message to UI immediately
    dispatch(addOptimisticMessage({
      id: `optimistic-${Date.now()}`,
      role: "user",
      content: msg,
      timestamp: new Date().toISOString(),
      confirmed: false,
    }));

    // Send to backend — note: backend uses "sessionId" not "conversationId"
    dispatch(sendMessage({
      message: msg,
      sessionId: chat.sessionId,
      docIds: docs.selectedDocIds,
    }));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #020617; font-family: 'Inter', system-ui, sans-serif; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bounce { 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        .markdown-body p { margin: 0 0 8px; }
        .markdown-body p:last-child { margin-bottom: 0; }
        .markdown-body pre { background: rgba(0,0,0,0.4); border: 1px solid rgba(99,102,241,0.2); border-radius: 6px; padding: 12px; overflow-x: auto; margin: 8px 0; }
        .markdown-body code { font-family: monospace; font-size: 13px; }
        .markdown-body :not(pre) > code { background: rgba(99,102,241,0.15); padding: 1px 5px; border-radius: 3px; color: #a5b4fc; }
        .markdown-body ul, .markdown-body ol { padding-left: 20px; margin: 6px 0; }
        .markdown-body li { margin: 3px 0; }
        .markdown-body strong { color: #c7d2fe; }
        .markdown-body h1,.markdown-body h2,.markdown-body h3 { color: #e2e8f0; margin: 12px 0 6px; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.3); border-radius: 2px; }
        textarea:focus { outline: none; }
      `}</style>

      <div style={{ display: "flex", height: "100vh", background: "#020617", color: "#e2e8f0" }}>

        {/* ── Sidebar ───────────────────────────────────────────────────────── */}
        <aside style={{
          width: "300px", flexShrink: 0,
          borderRight: "1px solid rgba(99,102,241,0.15)",
          display: "flex", flexDirection: "column",
          background: "rgba(8,16,32,0.9)",
        }}>
          {/* Logo */}
          <div style={{ padding: "20px", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{
                width: "36px", height: "36px", borderRadius: "10px",
                background: "linear-gradient(135deg, #6366f1, #4f46e5)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 4px 12px rgba(99,102,241,0.4)", color: "white",
              }}>
                <Icon.Bot />
              </div>
              <div>
                <h1 style={{ fontSize: "16px", fontWeight: 700 }}>RAG Chat</h1>
                <p style={{ fontSize: "11px", color: "#4b5563" }}>Document Intelligence</p>
              </div>
            </div>
          </div>

          {/* Upload */}
          <div style={{ padding: "16px", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>
            <p style={{ fontSize: "11px", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "10px" }}>
              Upload Document
            </p>
            <UploadZone
              onUpload={handleUpload}
              uploading={docs.uploadStatus === "uploading"}
              uploadError={docs.uploadError}
              uploadStatus={docs.uploadStatus}
            />
          </div>

          {/* Document list */}
          <div style={{ flex: 1, overflow: "auto", padding: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
              <p style={{ fontSize: "11px", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Documents ({docs.items.length})
              </p>
              {docs.selectedDocIds.length > 0 && (
                <button
                  onClick={() => dispatch(clearSelection())}
                  style={{ fontSize: "11px", color: "#818cf8", background: "none", border: "none", cursor: "pointer" }}
                >
                  Clear filter
                </button>
              )}
            </div>

            {docs.loading ? (
              <p style={{ fontSize: "13px", color: "#4b5563", textAlign: "center", marginTop: "20px" }}>Loading…</p>
            ) : docs.items.length === 0 ? (
              <p style={{ fontSize: "13px", color: "#374151", textAlign: "center", marginTop: "20px" }}>
                No documents yet.<br />Upload to get started.
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {docs.items.map((doc) => (
                  <DocItem
                    key={doc.id}
                    doc={doc}
                    selected={docs.selectedDocIds.includes(doc.id)}
                    onToggle={() => dispatch(toggleDocSelection(doc.id))}
                    onDelete={(id) => dispatch(deleteDocument(id))}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Stats footer */}
          <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(99,102,241,0.1)", display: "flex", gap: "20px" }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: "18px", fontWeight: 700, color: "#818cf8" }}>{docs.items.length}</p>
              <p style={{ fontSize: "10px", color: "#4b5563" }}>docs</p>
            </div>
            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: "18px", fontWeight: 700, color: "#818cf8" }}>
                {docs.items.reduce((s, d) => s + (d.stats?.totalChunks || 0), 0)}
              </p>
              <p style={{ fontSize: "10px", color: "#4b5563" }}>chunks</p>
            </div>
          </div>
        </aside>

        {/* ── Main Chat ─────────────────────────────────────────────────────── */}
        <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Top bar */}
          <div style={{
            padding: "14px 24px", borderBottom: "1px solid rgba(99,102,241,0.1)",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            background: "rgba(8,16,32,0.7)",
          }}>
            <div>
              <h2 style={{ fontSize: "15px", fontWeight: 600 }}>
                {docs.selectedDocIds.length > 0
                  ? `Searching ${docs.selectedDocIds.length} selected doc${docs.selectedDocIds.length > 1 ? "s" : ""}`
                  : "Searching all documents"}
              </h2>
              <p style={{ fontSize: "12px", color: "#4b5563" }}>
                {chat.sessionId ? `Session: ${chat.sessionId.slice(0, 8)}…` : "New session"}
              </p>
            </div>
            <button
              onClick={() => dispatch(clearChat())}
              style={{
                padding: "6px 14px", borderRadius: "8px",
                border: "1px solid rgba(99,102,241,0.3)",
                background: "rgba(99,102,241,0.08)", color: "#a5b4fc",
                fontSize: "13px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: "6px",
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = "rgba(99,102,241,0.18)")}
              onMouseOut={(e) => (e.currentTarget.style.background = "rgba(99,102,241,0.08)")}
            >
              <Icon.Plus /> New Chat
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflow: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
            {chat.messages.length === 0 && (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: "16px" }}>
                <div style={{
                  width: "64px", height: "64px", borderRadius: "16px",
                  background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(79,70,229,0.1))",
                  border: "1px solid rgba(99,102,241,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center", color: "#6366f1",
                }}>
                  <Icon.Bot />
                </div>
                <div>
                  <p style={{ fontSize: "18px", fontWeight: 600, color: "#e2e8f0", marginBottom: "8px" }}>Ask about your documents</p>
                  <p style={{ fontSize: "14px", color: "#4b5563", maxWidth: "360px" }}>
                    Upload PDFs, Word docs, or text files — then ask questions and get AI answers with cited sources.
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", maxWidth: "500px" }}>
                  {["Summarize the key points", "What are the main conclusions?", "List all mentioned dates", "Explain the methodology"].map((q) => (
                    <button
                      key={q}
                      onClick={() => { dispatch(setInputValue(q)); textareaRef.current?.focus(); }}
                      style={{
                        padding: "8px 14px", borderRadius: "20px",
                        border: "1px solid rgba(99,102,241,0.25)",
                        background: "rgba(99,102,241,0.08)", color: "#818cf8",
                        fontSize: "13px", cursor: "pointer",
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.background = "rgba(99,102,241,0.15)")}
                      onMouseOut={(e) => (e.currentTarget.style.background = "rgba(99,102,241,0.08)")}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {chat.messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)}
            {chat.status === "loading" && <TypingIndicator />}

            {chat.error && (
              <div style={{
                padding: "12px 16px", borderRadius: "10px",
                background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
                color: "#fca5a5", fontSize: "14px",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <span>⚠ {chat.error}</span>
                <button onClick={() => dispatch(clearError())} style={{ background: "none", border: "none", color: "#fca5a5", cursor: "pointer" }}>
                  <Icon.X />
                </button>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input bar */}
          <div style={{ padding: "16px 24px", borderTop: "1px solid rgba(99,102,241,0.1)", background: "rgba(8,16,32,0.8)" }}>
            <div style={{
              display: "flex", gap: "12px", alignItems: "flex-end",
              background: "rgba(15,23,42,0.9)",
              border: "1px solid rgba(99,102,241,0.3)",
              borderRadius: "14px", padding: "10px 14px",
              boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
            }}>
              <textarea
                ref={textareaRef}
                value={chat.inputValue}
                onChange={(e) => dispatch(setInputValue(e.target.value))}
                onKeyDown={handleKeyDown}
                placeholder={docs.items.length === 0 ? "Upload a document first…" : "Ask a question about your documents…"}
                disabled={docs.items.length === 0 || chat.status === "loading"}
                rows={1}
                style={{
                  flex: 1, background: "none", border: "none",
                  color: "#e2e8f0", fontSize: "14px",
                  resize: "none", lineHeight: 1.5,
                  maxHeight: "120px", overflowY: "auto",
                  fontFamily: "inherit", outline: "none",
                }}
              />
              <button
                onClick={handleSend}
                disabled={!chat.inputValue.trim() || docs.items.length === 0 || chat.status === "loading"}
                style={{
                  width: "36px", height: "36px", borderRadius: "10px",
                  background: chat.inputValue.trim() && docs.items.length > 0 && chat.status !== "loading"
                    ? "linear-gradient(135deg, #6366f1, #4f46e5)"
                    : "rgba(99,102,241,0.15)",
                  border: "none",
                  cursor: chat.inputValue.trim() ? "pointer" : "not-allowed",
                  color: chat.inputValue.trim() ? "white" : "#374151",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, transition: "all 0.2s",
                }}
              >
                <Icon.Send />
              </button>
            </div>
            <p style={{ textAlign: "center", fontSize: "11px", color: "#374151", marginTop: "8px" }}>
              Enter to send · Shift+Enter for new line
              {docs.selectedDocIds.length > 0 ? ` · Filtering ${docs.selectedDocIds.length} doc(s)` : ""}
            </p>
          </div>
        </main>
      </div>
    </>
  );
}

