// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App.jsx";
// import "./index.css";
// import { GoogleOAuthProvider } from "@react-oauth/google";
// import { BrowserRouter } from "react-router-dom"; 

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     {/* Replace YOUR_CLIENT_ID with actual client id from Google Console */}
//     <GoogleOAuthProvider clientId="512406079288-vmrh9ivellfc4tbi0u1jvf8ri7sfe60q.apps.googleusercontent.com">
//       <App />
//     </GoogleOAuthProvider>
//   </React.StrictMode>
// );


import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId="512406079288-vmrh9ivellfc4tbi0u1jvf8ri7sfe60q.apps.googleusercontent.com">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </GoogleOAuthProvider>
  </React.StrictMode>
);
