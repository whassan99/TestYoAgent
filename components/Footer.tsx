export default function Footer() {
  return (
    <footer className="relative px-6 py-16 md:py-24">
      {/* Top border - solid orange */}
      <div className="absolute top-0 left-6 right-6 h-[2px] bg-[#FF5C00]/20" />

      <div className="max-w-3xl mx-auto">
        {/* Big logo mark */}
        <p className="font-display font-[800] uppercase text-7xl sm:text-[120px] text-[#FF5C00]/8 select-none mb-8 leading-none">
          tya
        </p>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-light font-light">
              no data collected. no signup. just vibes.
            </p>
            <p className="text-xs text-muted font-light">
              testyoagent is a dumb fun thing someone made. that&apos;s it.
            </p>
          </div>

          <a
            href="https://github.com/whassan99/TestYoAgent"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm text-muted border border-border px-3 py-1.5 rounded-none hover:border-[#FF5C00] hover:text-[#FF5C00] transition-all"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 16 16"
              fill="currentColor"
              className="opacity-50 group-hover:opacity-100 transition-opacity"
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            Source
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              className="opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5"
            >
              <path
                d="M3 8h10m0 0L9 4m4 4L9 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
