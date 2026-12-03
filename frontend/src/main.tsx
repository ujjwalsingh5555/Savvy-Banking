import { createRoot } from "react-dom/client";
import AppRouter from "./router/AppRouter";
import Toaster from "./pages/Toastersetting"

createRoot(document.getElementById("root")!).render(
<>
<AppRouter />
<Toaster/>
</>

);
