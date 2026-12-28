export default function KoleksiLoading() {
  return (
    <main className="min-h-screen bg-[#141414] text-[#F4F3EF]">
      <section className="w-full bg-[#141414] pt-36 pb-16 md:pt-44 md:pb-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="h-3 w-36 skeleton-dark" />

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-3">
              <div className="h-12 w-4/5 skeleton-dark" />
            </div>
            <div className="lg:col-span-4 space-y-2.5">
              <div className="h-4 w-full skeleton-dark" />
              <div className="h-4 w-4/5 lg:ml-auto skeleton-dark" />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F4F3EF] pb-20 md:pb-28">
        <div className="border-b border-[#181818]/15">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-12">
            <div className="flex items-center gap-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="h-10 w-24 skeleton-light" />
              ))}
            </div>
            <div className="h-4 w-32 skeleton-light" />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 pt-12 md:px-12 md:pt-16">
          <div className="grid grid-cols-1 border-t border-l border-[#181818]/15 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="border-r border-b border-[#181818]/15 p-7 sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <div className="h-3 w-24 skeleton-light" />
                  <div className="h-3 w-16 skeleton-light" />
                </div>

                <div className="my-7 aspect-[16/9] w-full skeleton-light" />

                <div className="border-t border-[#181818]/12 pt-5 space-y-3">
                  <div className="h-5 w-3/4 skeleton-light" />
                  <div className="h-3 w-1/2 skeleton-light" />
                  <div className="pt-3 flex items-center justify-between">
                    <div className="h-5 w-28 skeleton-light" />
                    <div className="h-4 w-16 skeleton-light" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
