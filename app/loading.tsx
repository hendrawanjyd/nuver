export default function Loading() {
  return (
    <main className="min-h-screen bg-[#141414] text-[#F4F3EF]">
      <section className="w-full bg-[#141414] pt-36 pb-20 md:pt-44 md:pb-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="h-3 w-40 skeleton-dark" />

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="h-12 w-full max-w-2xl skeleton-dark" />
              <div className="h-12 w-3/4 max-w-xl skeleton-dark" />
            </div>
            <div className="lg:col-span-4 space-y-3">
              <div className="h-4 w-full skeleton-dark" />
              <div className="h-4 w-5/6 skeleton-dark" />
            </div>
          </div>

          <div className="mt-14 aspect-[16/8] w-full skeleton-dark" />
        </div>
      </section>

      <section className="w-full bg-[#F4F3EF] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="h-52 w-full skeleton-light" />
            <div className="h-52 w-full skeleton-light" />
          </div>
        </div>
      </section>
    </main>
  );
}
