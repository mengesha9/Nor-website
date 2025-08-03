export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50/50 dark:bg-neutral-900">
      <div className="text-center">
        <div className="relative">
          {/* Animated gradient background */}
          <div className="absolute inset-0 -m-8 bg-gradient-to-r from-primary-100/30 via-primary-300/30 to-primary-500/30 dark:from-primary-900/20 dark:via-primary-700/20 dark:to-primary-500/20 animate-gradient-x rounded-lg"></div>
          
          {/* Loading text with subtle animation */}
          <div className="relative text-xl font-medium text-neutral-600 dark:text-neutral-300">
            <span className="inline-block animate-float-1">P</span>
            <span className="inline-block animate-float-2">r</span>
            <span className="inline-block animate-float-3">e</span>
            <span className="inline-block animate-float-4">p</span>
            <span className="inline-block animate-float-5">a</span>
            <span className="inline-block animate-float-6">r</span>
            <span className="inline-block animate-float-7">i</span>
            <span className="inline-block animate-float-8">n</span>
            <span className="inline-block animate-float-9">g</span>
            <span className="inline-block">&nbsp;</span>
            <span className="inline-block animate-float-10">y</span>
            <span className="inline-block animate-float-11">o</span>
            <span className="inline-block animate-float-12">u</span>
            <span className="inline-block animate-float-13">r</span>
            <span className="inline-block">&nbsp;</span>
            <span className="inline-block animate-float-14">e</span>
            <span className="inline-block animate-float-15">x</span>
            <span className="inline-block animate-float-16">p</span>
            <span className="inline-block animate-float-17">e</span>
            <span className="inline-block animate-float-18">r</span>
            <span className="inline-block animate-float-19">i</span>
            <span className="inline-block animate-float-20">e</span>
            <span className="inline-block animate-float-21">n</span>
            <span className="inline-block animate-float-22">c</span>
            <span className="inline-block animate-float-23">e</span>
            <span className="inline-block animate-float-24">.</span>
            <span className="inline-block animate-float-25">.</span>
            <span className="inline-block animate-float-26">.</span>
          </div>
        </div>
      </div>
    </div>
  );
} 