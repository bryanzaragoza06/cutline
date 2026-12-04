import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import NavBar from "@/components/NavBar";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  return (
    <>
      <NavBar email={session.user.email ?? ""} />
      <main className="px-6 py-8 md:ml-64 md:px-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </>
  );
}
