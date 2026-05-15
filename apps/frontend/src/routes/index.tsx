import { createRoute, Link } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Folder,
  HardDrive,
  Share2,
  Cloud,
  ArrowRight,
  LayoutGrid,
  Lock,
  ExternalLink,
} from "lucide-react";
import { GoogleDrive } from "@/components/icons/google-drive-svg";
import { Dropbox as DropboxIcon } from "@/components/icons/dropbox-svg";
import { MicrosoftOneDrive } from "@/components/icons/one-drive-svg";
import { Route as rootRoute } from "./__root";

// Floating logo components as background decorations
// Shows: Google Drive, Dropbox, Microsoft OneDrive
const FloatingLogos = () => (
  <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none">
    {/* Google Drive logo - top left */}
    <div className="absolute top-12 left-16 animate-float-slow">
      <div className="rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm shadow-lg p-4">
        <GoogleDrive className="w-24 h-24 rounded-2xl" />
      </div>
    </div>

    {/* Dropbox logo - top right */}
    <div className="absolute top-12 right-16 animate-float-medium">
      <div className="rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm shadow-lg p-4">
        <DropboxIcon className="w-24 h-24 rounded-2xl" />
      </div>
    </div>

    {/* Microsoft OneDrive logo - bottom left */}
    <div className="absolute bottom-12 left-16 animate-float-slow">
      <div className="rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-sm shadow-lg p-4">
        <MicrosoftOneDrive className="w-24 h-24 rounded-2xl" />
      </div>
    </div>
  </div>
);

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
          <HardDrive className="h-6 w-6 text-primary" />
          DriveClone
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            hash="features"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
          >
            Features
          </Link>
          <Link
            to="/login"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className={buttonVariants({ variant: "default", size: "sm" })}
          >
            Get started
          </Link>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/login"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className={buttonVariants({ variant: "default", size: "sm" })}
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pt-4 pb-16 sm:px-6 sm:pt-20 lg:px-8 flex items-center justify-center">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-primary/[0.02] blur-3xl" />
      </div>
      <FloatingLogos />
      <div className="flex flex-col items-center w-full max-w-4xl">
        <div className="text-center flex flex-col items-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Store, share, and collaborate
            <br />
            <span className="text-primary">on your files</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-6 text-muted-foreground md:text-lg">
            DriveClone brings all your files together in one place. Upload,
            organize, and share documents, photos, and videos with ease.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/signup"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "shadow-lg shadow-primary/25",
              })}
            >
              Get started free <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              to="/drive"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "shadow-sm",
              })}
            >
              <LayoutGrid className="mr-2 h-4 w-4" />
              Launch demo
            </Link>
          </div>
        </div>
        <div className="mt-12 w-full max-w-3xl rounded-xl border bg-card p-3 shadow-2xl">
          <div className="rounded-lg bg-muted/50 p-3">
            <div className="flex items-center gap-2 border-b pb-2 px-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 text-center text-xs text-muted-foreground">
                DriveClone — My Drive
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 p-3">
              {["Projects", "Documents", "Photos", "Work"].map((name) => (
                <div
                  key={name}
                  className="flex flex-col items-center gap-1.5 rounded-md border bg-background p-3"
                >
                  <Folder className="h-8 w-8 text-primary/70" />
                  <span className="text-xs font-medium">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Cloud,
      title: "Cloud storage",
      description:
        "Store all your files in the cloud and access them from anywhere, on any device.",
    },
    {
      icon: Share2,
      title: "Easy sharing",
      description:
        "Share files and folders with anyone. Control who can view, comment, or edit.",
    },
    {
      icon: Folder,
      title: "Smart organization",
      description:
        "Organize your files into folders, star important ones, and search instantly.",
    },
    {
      icon: Lock,
      title: "Secure by design",
      description:
        "Your files are encrypted and protected with industry-standard security measures.",
    },
  ];

  return (
    <section
      id="features"
      className="relative overflow-hidden border-t px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/[0.02] blur-3xl" />
      </div>
      <div className="flex flex-col items-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need
          </h2>
          <p className="mt-4 text-muted-foreground">
            Powerful features to manage your digital life
          </p>
        </div>
        <div className="mt-16 grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="bg-muted/50 ring-0 h-full"
            >
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle className="mt-3 text-lg">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative overflow-hidden border-t px-4 py-24 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-primary/[0.03] blur-3xl" />
      </div>
      <div className="flex flex-col items-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            Create your free account today. No credit card required.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link
              to="/signup"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "shadow-lg shadow-primary/25",
              })}
            >
              Create free account
            </Link>
            <Link
              to="/login"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "shadow-sm",
              })}
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex w-full flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <HardDrive className="h-4 w-4" />
          DriveClone &copy; {new Date().getFullYear()}
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">
            Privacy
          </Link>
          <Link to="/" className="hover:text-foreground transition-colors">
            Terms
          </Link>
          <a
            href="https://github.com"
            className="hover:text-foreground transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
