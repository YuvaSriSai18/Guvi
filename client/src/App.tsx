import { BrowserRouter as Router , Navigate } from "react-router-dom";
import AllRoutes from "./components/common/AllRoutes";
import { useState } from "react";
import SideNavBar from "./components/common/SideNavBar";
import { SidebarProvider, SidebarTrigger } from "./components/ui/sidebar";
import { Avatar, AvatarFallback } from "./components/ui/avatar";

export default function App() {
  const [isLogin, setIsLogin] = useState(true);
  
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  if (isLogin == false) {
    return <Navigate to="/login" replace />
  }
  
  return (
    <Router>
      <SidebarProvider>
        <div className="min-h-screen flex w-full">
          <SideNavBar />
          <div className="flex-1 flex flex-col">
            <header className="h-16 flex items-center justify-between border-b border-slate-200 px-6 bg-white">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="text-slate-600 hover:text-slate-900" />
                <div>
                  <h1 className="text-lg font-semibold text-slate-900">ContriByte</h1>
                  <p className="text-xs text-slate-500">{today}</p>
                </div>
              </div>
            </header>
            <main className="flex-1 overflow-auto bg-slate-50">
              <div className="min-h-screen p-8">
                <AllRoutes />
              </div>
            </main>
          </div>
        </div>
      </SidebarProvider>
    </Router>
  );
}
