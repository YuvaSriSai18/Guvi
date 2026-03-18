import {
  LayoutDashboard,
  Users,
  FolderGit2,
  ReceiptText,
  LogOut,
  Settings,
  ChevronsUpDown,
  User,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "../ui/sidebar";
import { Button } from "../ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import type { User as UserType } from "@/types";
const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Developers", url: "/developers", icon: Users },
  { title: "Projects", url: "/projects", icon: FolderGit2 },
  { title: "Contracts", url: "/contracts", icon: ReceiptText },
  { title: "Settings", url: "/settings", icon: Settings },
];
export default function SideNavBar() {
  const { state, toggleSidebar } = useSidebar();
  const collapsed = state === "collapsed";
  const user: UserType = {
    email: "demo@gmail.com",
    displayName: "Demo Gmail",
    photoURL: "https://avatars.githubusercontent.com/u/121250689?v=4&size=64",
  };
  return (
    <TooltipProvider>
      <Sidebar 
        collapsible="icon"
        className="bg-white border-r border-slate-200 shadow-sm"
      >
        <SidebarContent className="pt-6 flex flex-col h-full bg-white">
          {!collapsed && (
            <div className="px-6 pb-6 border-b border-slate-100">
              <div className="w-full flex items-center gap-3 bg-blue-50 p-3 rounded-lg hover:bg-blue-100 transition-colors">
                <img
                  src="https://res.cloudinary.com/dvbsion81/image/upload/v1773815726/logo_totoke.png"
                  alt="ContriByte"
                  className="w-10 h-10 p-1 rounded-md"
                />
                <div className="flex flex-col">
                  <p className="font-semibold text-slate-900 text-base leading-tight">Contribyte</p>
                </div>
              </div>
            </div>
          )}
        <SidebarGroup className="flex-1 py-4">
          <SidebarGroupLabel className="text-slate-500 uppercase text-[11px] tracking-widest font-medium px-4 mb-3">
            Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    {collapsed ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <NavLink
                            to={item.url}
                            className={({ isActive }) =>
                              `flex items-center justify-center w-full px-4 py-2.5 rounded-lg transition-all duration-200 group ${
                                isActive
                                  ? "bg-blue-100 text-blue-700 font-medium"
                                  : "text-slate-600 "
                              }`
                            }
                          >
                            <item.icon className="h-4 w-4 m-auto" />
                          </NavLink>
                        </TooltipTrigger>
                        <TooltipContent side="right">
                          {item.title}
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <NavLink
                        to={item.url}
                        className={({ isActive }) =>
                          `flex items-center w-full px-4 py-2.5 rounded-lg transition-all duration-200 group ${
                            isActive
                              ? "bg-blue-100 text-blue-700 font-medium"
                              : " hover:bg-slate-50"
                          }`
                        }
                      >
                        <item.icon className="mr-3 h-4 w-4 flex-shrink-0" />
                        <span className="text-sm">{item.title}</span>
                      </NavLink>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="mt-auto pt-4 border-t border-slate-100">
          {!collapsed && user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-between px-3 py-3 h-auto text-left hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <Avatar className="h-9 w-9 flex-shrink-0">
                      <AvatarImage
                        src={user.photoURL || ""}
                        alt={user.displayName || ""}
                      />
                      <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold text-sm">
                        {user.displayName?.charAt(0) || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {user.displayName}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <ChevronsUpDown className="h-4 w-4 flex-shrink-0 text-slate-400 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem className="cursor-pointer gap-2 py-2">
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer gap-2 py-2 text-red-600">
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {collapsed && user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-full h-10 hover:bg-slate-100 rounded-lg"
                >
                  <Avatar className="h-6 w-6">
                    <AvatarImage
                      src={user.photoURL || ""}
                      alt={user.displayName || ""}
                    />
                    <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold text-xs">
                      {user.displayName?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem className="cursor-pointer gap-2 py-2">
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer gap-2 py-2 text-red-600">
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </SidebarGroup>
      </SidebarContent>
      </Sidebar>
    </TooltipProvider>
  );
}
