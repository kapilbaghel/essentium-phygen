export default function Loading() {
  return (
    <main className="min-h-screen bg-[#F8F6F0] px-4 py-12 md:px-8 lg:px-16">
      <article className="mx-auto max-w-5xl animate-pulse">

        {/* IMAGE */}
        <div className="mb-8 h-[300px] w-full rounded-2xl bg-gray-300 md:h-[500px]" />

        {/* DATE / READ TIME */}
        <div className="mb-4 flex items-center gap-2">
          <div className="h-3 w-24 rounded bg-gray-300" />
          <div className="h-3 w-2 rounded bg-gray-300" />
          <div className="h-3 w-20 rounded bg-gray-300" />
        </div>

        {/* TITLE */}
        <div className="mb-3 h-12 w-4/5 rounded bg-gray-300 md:h-16" />
        <div className="mb-6 h-12 w-3/5 rounded bg-gray-300 md:h-16" />

        {/* EXCERPT */}
        <div className="mb-3 h-5 w-full rounded bg-gray-300" />
        <div className="mb-3 h-5 w-11/12 rounded bg-gray-300" />
        <div className="mb-8 h-5 w-4/5 rounded bg-gray-300" />

        {/* CONTENT */}
        <div className="space-y-3">
          <div className="h-4 w-full rounded bg-gray-300" />
          <div className="h-4 w-full rounded bg-gray-300" />
          <div className="h-4 w-11/12 rounded bg-gray-300" />
          <div className="h-4 w-10/12 rounded bg-gray-300" />
        </div>

      </article>
    </main>
  );
}