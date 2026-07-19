export const DashboardShell = () => {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <div className="flex">
        <aside className="min-h-screen w-64 border-r border-slate-200 bg-white p-6">
          <h1 className="text-lg font-semibold">Compliance Platform</h1>
          <nav className="mt-6 space-y-2 text-sm text-slate-600">
            <p className="rounded bg-slate-100 px-3 py-2">Dashboard</p>
            <p className="rounded px-3 py-2">Regulations</p>
            <p className="rounded px-3 py-2">Reports</p>
          </nav>
        </aside>

        <div className="flex-1">
          <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
            <p className="font-medium">AI Powered Regulatory Compliance Intelligence</p>
            <p className="text-sm text-slate-500">Milestone v0.1</p>
          </header>

          <main className="p-6">
            <div className="grid gap-4 md:grid-cols-3">
              <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">Sidebar widgets</section>
              <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:col-span-2">Primary dashboard content</section>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
