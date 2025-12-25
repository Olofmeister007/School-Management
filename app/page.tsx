import Image from "next/image";
import Header from "@/app/components/Header"
import { Sidebar } from "@/app/components/Sidebar"

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background">
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <div className="flex-1 lg:ml-64">
        <Header />
      </div>

    </div>

  );
}
