import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="relative w-full min-h-[calc(100vh-64px)] flex flex-col items-center justify-start pt-24 md:pt-32 text-center overflow-hidden">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero/world-cup-lab.png"
          alt="World Cup Intelligence Lab Hero Background"
          fill
          priority
          className="object-cover"
        />
        {/* Subtle Paper Texture (No opacity overlay) */}
        <div className="absolute inset-0 bg-paper-texture opacity-30"></div>
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col items-center px-8 md:px-12 py-8 md:py-10 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 bg-deepblue/40 backdrop-blur-md border border-white/10 rounded-3xl shadow-2xl">
        <h1 className="font-display font-extrabold text-5xl md:text-[80px] leading-tight mb-4 text-white tracking-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] text-center">
          WORLD CUP<br/>
          <span className="text-gold">INTELLIGENCE</span> LAB
        </h1>
        <p className="font-body text-white/90 text-lg md:text-2xl font-medium max-w-2xl mb-8 drop-shadow-md text-center">
          94 Years of FIFA World Cup History.<br/>Uncovered. Analyzed. Visualized.
        </p>
        
        <Link href="/teams" className="px-10 py-4 bg-gold text-deepblue font-display font-bold text-xl rounded-full hover:bg-gold-light transition-all duration-300 shadow-[0_0_30px_rgba(201,162,39,0.4)] hover:shadow-[0_0_50px_rgba(201,162,39,0.6)] hover:-translate-y-1">
          Enter The Lab
        </Link>
      </div>
    </div>
  );
}
