"use client";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import {
  HardDrive,
  Plus,
  Share2,
  Clock,
  Star,
  Trash2,
  ChevronDown,
  Search,
  Bell,
  Settings,
  Menu,
  LogOut,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/auth-context";

const navItems = [
  { icon: HardDrive, label: "My Drive", href: "/drive", active: true },
  { icon: Share2, label: "Shared with me", href: "#", active: false },
  { icon: Clock, label: "Recent", href: "#", active: false },
  { icon: Star, label: "Starred", href: "#", active: false },
  { icon: Trash2, label: "Trash", href: "#", active: false },
];

export default function DriveLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex items-center gap-2 text-muted-foreground">
          <HardDrive className="h-5 w-5 animate-pulse text-primary" />
          <span className="text-sm">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r bg-background transition-transform duration-200 lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-14 items-center gap-2 border-b px-4">
          <HardDrive className="h-5 w-5 text-primary" />
          <span className="font-semibold">DriveClone</span>
        </div>

        <div className="p-3">
          <Button className="w-full justify-start gap-2 shadow-sm" size="sm">
            <Plus className="h-4 w-4" />
            New
            <ChevronDown className="ml-auto h-3 w-3 opacity-60" />
          </Button>
        </div>

        <nav className="flex-1 space-y-0.5 px-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                item.active
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t p-4">
          <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>Storage</span>
            <span>1.2 GB / 15 GB</span>
          </div>
          <Progress value={8} className="w-full" />
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-14 items-center gap-4 border-b px-4">
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>

          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search in Drive"
              className="w-full rounded-lg border bg-muted/50 py-1.5 pl-9 pr-4 text-sm outline-none focus:border-primary/50 focus:bg-background focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button className="rounded-full p-2 text-muted-foreground hover:bg-accent transition-colors">
              <Bell className="h-4 w-4" />
            </button>
            <button className="rounded-full p-2 text-muted-foreground hover:bg-accent transition-colors">
              <Settings className="h-4 w-4" />
            </button>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground hover:opacity-90 transition-opacity cursor-pointer">
                {initials}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <div className="px-2 py-1.5 text-xs text-muted-foreground border-b pb-2 mb-1">
                  <p className="font-medium text-foreground text-sm">{user.name}</p>
                  <p className="truncate">{user.email}</p>
                </div>
                <DropdownMenuItem onClick={() => router.push("/drive")}>
                  <UserIcon className="mr-2 h-4 w-4" /> Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-destructive"
                  onClick={() => {
                    logout();
                    router.push("/login");
                  }}
                >
                  <LogOut className="mr-2 h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
