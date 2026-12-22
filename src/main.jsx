import { StrictMode } from "react";
   import { createRoot } from "react-dom/client";
   import App from "./App.jsx";
   // import { i18n, I18nProvider, activate } from "./i18n"; (we should wait reda to do this part)
   import { HashRouter } from "react-router";

    //activate("en");  (we should wait reda to do this part)

   createRoot(document.getElementById("root")).render(
     <StrictMode>
       <HashRouter>
         {/* <I18nProvider i18n={i18n}>  (we should wait reda to do this part) */}
           <App />
         {/* </I18nProvider> (we should wait reda to do this part) */}
       </HashRouter>
     </StrictMode>,
   );