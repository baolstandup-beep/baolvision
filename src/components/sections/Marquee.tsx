export default function Marquee() {
  const words = [
    'BRANDING',
    'DESIGN GRAPHIQUE',
    'DIGITAL',
    'PACKAGING',
    'WEB DESIGN',
    'MOTION DESIGN',
    'IMPRESSION',
    'PHOTO',
    'VIDÉO',
  ];

  return (
    <div className="w-full bg-[#155678] py-5 overflow-hidden border-y border-[#0e3b53] select-none shadow-inner">
      <div className="animate-marquee flex items-center whitespace-nowrap">
        {[...words, ...words, ...words, ...words].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 mx-4">
            <span className="text-[#f2f2f2] hover:text-[#07d88d] font-extrabold text-sm sm:text-base tracking-[0.25em] transition-colors duration-300">
              {item}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#07d88d] shadow-xs shadow-[#07d88d]" />
          </div>
        ))}
      </div>
    </div>
  );
}
