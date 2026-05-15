"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Folder,
  FileText,
  Image,
  Video,
  FileArchive,
  File,
  MoreVertical,
  Star,
  Share2,
  Trash2,
  Download,
  Grid3X3,
  List,
  ArrowUp,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

interface DriveItem {
  id: string;
  name: string;
  type: "folder" | "file";
  icon?: LucideIcon;
  modifiedAt: string;
  size?: string;
  owner?: string;
}

const mockFolders: DriveItem[] = [
  { id: "f1", name: "Projects", type: "folder", modifiedAt: "2 hours ago", owner: "me" },
  { id: "f2", name: "Documents", type: "folder", modifiedAt: "Yesterday", owner: "me" },
  { id: "f3", name: "Photos", type: "folder", modifiedAt: "3 days ago", owner: "me" },
  { id: "f4", name: "Work", type: "folder", modifiedAt: "Last week", owner: "me" },
  { id: "f5", name: "Shared with me", type: "folder", modifiedAt: "Last week", owner: "me" },
  { id: "f6", name: "Archive", type: "folder", modifiedAt: "2 weeks ago", owner: "me" },
];

const mockFiles: DriveItem[] = [
  { id: "file1", name: "Project Proposal.pdf", type: "file", icon: FileText, modifiedAt: "1 hour ago", size: "2.4 MB", owner: "me" },
  { id: "file2", name: "Budget 2026.xlsx", type: "file", icon: FileText, modifiedAt: "3 hours ago", size: "856 KB", owner: "me" },
  { id: "file3", name: "Team Photo.jpg", type: "file", icon: Image, modifiedAt: "Yesterday", size: "4.1 MB", owner: "me" },
  { id: "file4", name: "Demo Video.mp4", type: "file", icon: Video, modifiedAt: "2 days ago", size: "128 MB", owner: "me" },
  { id: "file5", name: "Backup archive.zip", type: "file", icon: FileArchive, modifiedAt: "3 days ago", size: "45 MB", owner: "me" },
  { id: "file6", name: "Meeting Notes.md", type: "file", icon: FileText, modifiedAt: "4 days ago", size: "12 KB", owner: "me" },
  { id: "file7", name: "Logo.png", type: "file", icon: Image, modifiedAt: "Last week", size: "340 KB", owner: "me" },
  { id: "file8", name: "Presentation.pptx", type: "file", icon: FileText, modifiedAt: "Last week", size: "5.2 MB", owner: "me" },
];

export default function DrivePage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const allItems = [...mockFolders, ...mockFiles];

  return (
    <div className="p-4 sm:p-6">
      <div className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">My Drive</span>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <ArrowUp className="h-3.5 w-3.5" />
            Upload
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5">
            Type
          </Button>
        </div>
        <div className="flex items-center gap-1 rounded-lg border p-0.5">
          <button
            onClick={() => setViewMode("grid")}
            className={`rounded-md p-1.5 transition-colors ${viewMode === "grid" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Grid3X3 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`rounded-md p-1.5 transition-colors ${viewMode === "list" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {allItems.map((item) => (
            <FileGridCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border">
          {allItems.map((item, index) => (
            <FileListRow key={item.id} item={item} isLast={index === allItems.length - 1} />
          ))}
        </div>
      )}
    </div>
  );
}

function FileGridCard({ item }: { item: DriveItem }) {
  const Icon = item.type === "folder" ? Folder : item.icon || File;

  return (
    <Card className="group relative overflow-hidden p-0 hover:ring-primary/30 transition-all cursor-pointer">
      <div className="flex flex-col items-center gap-2 p-4 pt-6">
        <Icon className={`h-10 w-10 ${item.type === "folder" ? "text-primary/70" : "text-muted-foreground"}`} />
        <span className="w-full truncate text-center text-xs font-medium">{item.name}</span>
        <span className="text-[10px] text-muted-foreground">{item.modifiedAt}</span>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger className="absolute top-1 right-1 rounded-md p-1 opacity-0 group-hover:opacity-100 hover:bg-accent transition-all cursor-pointer">
          <MoreVertical className="h-4 w-4 text-muted-foreground" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem>
            <Star className="mr-2 h-4 w-4" /> Star
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Share2 className="mr-2 h-4 w-4" /> Share
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Download className="mr-2 h-4 w-4" /> Download
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive">
            <Trash2 className="mr-2 h-4 w-4" /> Move to trash
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Card>
  );
}

function FileListRow({ item, isLast }: { item: DriveItem; isLast: boolean }) {
  const Icon = item.type === "folder" ? Folder : item.icon || File;

  return (
    <div
      className={`group flex items-center gap-3 px-4 py-2.5 hover:bg-accent/50 transition-colors cursor-pointer ${!isLast ? "border-b" : ""}`}
    >
      <Icon className={`h-5 w-5 shrink-0 ${item.type === "folder" ? "text-primary/70" : "text-muted-foreground"}`} />
      <span className="flex-1 truncate text-sm">{item.name}</span>
      <span className="hidden w-24 text-right text-xs text-muted-foreground sm:block">{item.owner}</span>
      <span className="hidden w-20 text-right text-xs text-muted-foreground sm:block">{item.size}</span>
      <span className="w-28 text-right text-xs text-muted-foreground">{item.modifiedAt}</span>
      <DropdownMenu>
        <DropdownMenuTrigger className="rounded-md p-1 opacity-0 group-hover:opacity-100 hover:bg-accent transition-all cursor-pointer">
          <MoreVertical className="h-4 w-4 text-muted-foreground" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem>
            <Star className="mr-2 h-4 w-4" /> Star
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Share2 className="mr-2 h-4 w-4" /> Share
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Download className="mr-2 h-4 w-4" /> Download
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive">
            <Trash2 className="mr-2 h-4 w-4" /> Move to trash
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
