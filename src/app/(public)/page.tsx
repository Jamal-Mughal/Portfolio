import { prisma } from "@/lib/prisma";

export default async function Home() {
  const profileCount = await prisma.profile.count();

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-background px-6 text-center">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Jamal <span className="text-accent">Mughal</span>
      </h1>
      <p className="mt-3 max-w-md text-base text-muted">
        Portfolio site under construction — public sections and admin
        dashboard coming soon.
      </p>
      <p className="mt-6 text-sm text-muted">
        (Debug check — Profile rows in database: {profileCount})
      </p>
    </main>
  );
}
