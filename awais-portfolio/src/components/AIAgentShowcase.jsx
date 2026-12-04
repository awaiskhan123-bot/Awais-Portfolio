
// import React from 'react';
// import {
//   Bot,
//   Cpu,
//   Network,
//   ShieldCheck,
//   Terminal,
//   ArrowRight,
//   Zap,
//   Database,
//   User,
//   Send,
//   Server
// } from 'lucide-react';

// const architectureSteps = [
//   {
//     step: '01',
//     label: 'User Interaction',
//     icon: User,
//     desc: 'Visitors interact with the AI assistant through the portfolio interface and submit questions.'
//   },
//   {
//     step: '02',
//     label: 'Request Handling',
//     icon: Send,
//     desc: 'React manages user input, conversation state, loading indicators, and API requests.'
//   },
//   {
//     step: '03',
//     label: 'Backend Processing',
//     icon: Server,
//     desc: 'FastAPI receives requests, validates input, and manages communication with the AI service.'
//   },
//   {
//     step: '04',
//     label: 'Context Grounding',
//     icon: Database,
//     desc: 'Relevant profile information, technical skills, projects, and experience are included in the prompt.'
//   },
//   {
//     step: '05',
//     label: 'AI Inference',
//     icon: Bot,
//     desc: 'Google Gemini processes the contextual prompt and generates a relevant response.'
//   },
//   {
//     step: '06',
//     label: 'Response Delivery',
//     icon: Zap,
//     desc: 'The backend returns the generated response to React for display in the chat interface.'
//   }
// ];

// export default function AIAgentShowcase() {
//   return (
//     <section id="ai-showcase" className="section-shell reveal-on-scroll">
//       <div className="container">

//         {/* Section Heading */}
//         <div className="section-heading">
//           <span className="eyebrow">AI Engineering &amp; LLM Integration</span>

//           <h2>AI Assistant Architecture</h2>

//           <p className="section-desc">
//             An interactive AI-powered portfolio assistant built with React,
//             FastAPI, and Google Gemini. It uses contextual information and
//             prompt engineering to answer questions about my technical skills,
//             projects, and professional background.
//           </p>
//         </div>

//         {/* Architecture Panel */}
//         <div className="architecture-panel glass-panel">

//           <div className="arch-panel-top">
//             <div className="arch-panel-badge">
//               <Network size={16} />
//               <span>AI Request Processing Workflow</span>
//             </div>

//             <span className="arch-status-pill">
//               <span className="status-dot"></span>
//               System Architecture
//             </span>
//           </div>

//           {/* Architecture Flow */}
//           <div className="architecture-flow-grid">
//             {architectureSteps.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <div key={item.step} className="arch-step-card glass-panel">

//                   <div className="arch-step-header">
//                     <span className="arch-step-num">{item.step}</span>
//                     <Icon size={18} className="arch-step-icon" />
//                   </div>

//                   <h4>{item.label}</h4>
//                   <p>{item.desc}</p>

//                   {index < architectureSteps.length - 1 && (
//                     <div className="arch-connector" aria-hidden="true">
//                       <ArrowRight size={14} />
//                     </div>
//                   )}

//                 </div>
//               );
//             })}
//           </div>

//           {/* Technical Specifications */}
//           <div className="arch-specs-grid">

//             {/* Backend */}
//             <div className="arch-spec-card glass-panel">
//               <div className="arch-spec-title">
//                 <Cpu size={18} className="accent-purple" />
//                 <h4>Backend Engineering</h4>
//               </div>

//               <ul className="arch-spec-list">
//                 <li>FastAPI handles incoming requests and AI service communication.</li>
//                 <li>Pydantic models validate request data and API payloads.</li>
//                 <li>Environment variables keep API credentials outside frontend code.</li>
//                 <li>CORS middleware controls which frontend origins can access the API.</li>
//                 <li>Structured error handling manages API and model failures.</li>
//               </ul>
//             </div>

//             {/* AI and Context */}
//             <div className="arch-spec-card glass-panel">
//               <div className="arch-spec-title">
//                 <ShieldCheck size={18} className="accent-cyan" />
//                 <h4>AI &amp; Context Engineering</h4>
//               </div>

//               <ul className="arch-spec-list">
//                 <li>Google Gemini integration for natural language understanding and response generation.</li>
//                 <li>Prompt engineering provides instructions and response guidelines.</li>
//                 <li>Context grounding uses verified profile, skills, and project information.</li>
//                 <li>Response boundaries help reduce unsupported claims and irrelevant answers.</li>
//                 <li>Professional response formatting keeps information clear and consistent.</li>
//               </ul>
//             </div>

//             {/* Frontend */}
//             <div className="arch-spec-card glass-panel">
//               <div className="arch-spec-title">
//                 <Terminal size={18} className="accent-blue" />
//                 <h4>Frontend Engineering</h4>
//               </div>

//               <ul className="arch-spec-list">
//                 <li>React manages the assistant interface and conversation state.</li>
//                 <li>API integration connects the frontend with the FastAPI backend.</li>
//                 <li>Loading indicators provide feedback while responses are generated.</li>
//                 <li>Environment-based API URLs support different deployment environments.</li>
//                 <li>Responsive interface supports different screen sizes.</li>
//               </ul>
//             </div>

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
