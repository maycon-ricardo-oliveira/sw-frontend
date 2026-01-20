import { Sidebar } from "./Sidebar";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-[#ededed]">
        <Sidebar />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
