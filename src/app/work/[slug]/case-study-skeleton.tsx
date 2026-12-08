/**
 * Still placeholder with the same outer geometry as the real case study, so the streamed swap
 * doesn't shift anything. No shimmer, no pulse.
 */
export function CaseStudySkeleton() {
  const block = "rounded-[2px] bg-surface";
  return (
    <div aria-hidden="true">
      <div className="mt-10 max-w-[48rem]">
        <div className={`${block} h-[1em] w-[6ch] text-title`} />
        <div className={`${block} mt-4 h-7 w-full max-w-[34rem]`} />
        <div className={`${block} mt-5 h-4 w-48`} />
        <div className="mt-5 flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className={`${block} h-6 w-20`} />
          ))}
        </div>
      </div>
      <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="hidden lg:col-span-3 lg:block">
          <div className="space-y-2 border-l border-line pl-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={`${block} h-5 w-28`} />
            ))}
          </div>
        </div>
        <div className="space-y-14 lg:col-span-8 lg:col-start-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="border-t border-line pt-10 first:border-t-0 first:pt-0">
              <div className={`${block} h-7 w-48`} />
              <div className="mt-5 space-y-3">
                <div className={`${block} h-4 w-full max-w-measure`} />
                <div className={`${block} h-4 w-full max-w-measure`} />
                <div className={`${block} h-4 w-2/3 max-w-measure`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
