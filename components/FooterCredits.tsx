"use client";
export default function FooterCredits() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="h-[60vh] flex flex-col items-center justify-center gap-12 bg-[#050505] border-t border-white/5">
            <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase">A Study in Movement</span>
                <h2 className="text-xl tracking-[0.2em] font-light italic">NIHILIST PENGUIN</h2>
            </div>

            <div className="flex gap-8">
                <button
                    onClick={scrollToTop}
                    className="text-[11px] tracking-[0.4em] uppercase hover:text-white/60 transition-colors"
                >
                    Replay
                </button>
                <button
                    onClick={scrollToTop}
                    className="text-[11px] tracking-[0.4em] uppercase hover:text-white/60 transition-colors"
                >
                    Start Over
                </button>
            </div>
        </footer>
    );
}
