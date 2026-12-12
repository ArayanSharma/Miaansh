import {
  Plane,
  ShieldCheck,
  Globe,
  LayoutDashboard,
  Headset,
} from "lucide-react";

import { RouteOutlet } from "./components/RouteOutlet";

const features = [
  {
    icon: Globe,
    title: "Website Management",
    description: "Manage your website content.",
  },
  {
    icon: LayoutDashboard,
    title: "Centralized CMS",
    description: "Manage services, media and blogs.",
  },
  {
    icon: Headset,
    title: "Customer Enquiries",
    description: "Manage charter requests and messages.",
  },
];

export default function AuthLayout() {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Left Branding Panel */}
      <section className="relative hidden overflow-hidden bg-[#0f292e] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        {/* Background Decoration */}
        <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 size-[500px] rounded-full border border-white/10" />

        {/* Branding */}
        <div className="relative flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-xl bg-white/10">
            <Plane className="size-6" />
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              Miaansh Aviation
            </h2>

            <p className="text-xs text-white/60">
              Administration Portal
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative max-w-lg space-y-8">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-widest text-teal-300">
              Content Management System
            </p>

            <h1 className="text-4xl font-semibold leading-tight xl:text-5xl">
              Manage your aviation experience.
            </h1>

            <p className="leading-relaxed text-white/60">
              A centralized workspace to manage your website
              content, aviation services, media and customer
              enquiries.
            </p>
          </div>

          <div className="space-y-5">
            {features.map(
              ({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-center gap-4"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Icon className="size-5 text-teal-200" />
                  </div>

                  <div>
                    <p className="font-medium">{title}</p>

                    <p className="text-sm text-white/50">
                      {description}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="relative flex items-center gap-2 text-sm text-white/50">
          <ShieldCheck className="size-4" />
          Authorized personnel only
        </div>
      </section>

      {/* Right Authentication Panel */}
      <section className="flex min-h-screen flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-[420px]">
          {/* Mobile Branding */}
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <div className="flex size-11 items-center justify-center rounded-xl bg-teal-700 text-white">
              <Plane className="size-5" />
            </div>

            <span className="text-lg font-semibold">
              Miaansh Aviation
            </span>
          </div>

          <RouteOutlet />

          <footer className="mt-10 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Miaansh Aviation.
            All rights reserved.
          </footer>
        </div>
      </section>
    </main>
  );
}
