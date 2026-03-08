import React from 'react';

export default function ReelsGrid() {
  // Generate an array of placeholder images with varying heights to simulate a masonry grid
  const reels = Array.from({ length: 14 }).map((_, i) => ({
    id: i,
    src: `https://picsum.photos/seed/reel${i}/${400}/${Math.floor(Math.random() * 200) + 500}`,
  }));

  return (
    <section className="bg-[#F8FAFC] py-10 overflow-hidden">
      <div className="w-full px-2 sm:px-4">
        <div className="columns-2 md:columns-3 lg:columns-5 xl:columns-7 gap-2 sm:gap-4 space-y-2 sm:space-y-4">
          {reels.map((reel) => (
            <div key={reel.id} className="break-inside-avoid relative group rounded-xl overflow-hidden">
              <img
                src={reel.src}
                alt={`Reel ${reel.id}`}
                className="w-full h-auto object-cover rounded-xl transform transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Optional overlay for a more authentic look */}
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
