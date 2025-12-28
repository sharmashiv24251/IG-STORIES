"use client";

import StoryViewer from "@/components/StoryViewer";
import { STORIES } from "@/constants";
import Image from "next/image";
import { useState } from "react";

const Page = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (selectedIndex !== null) {
    return (
      <StoryViewer
        stories={STORIES}
        initialIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
      />
    );
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-black">
      <div className="flex gap-4 overflow-x-auto px-6 py-4 max-w-full scrollbar-hide">
        {STORIES.map((story, index) => (
          <div
            key={index}
            onClick={() => setSelectedIndex(index)}
            className="flex flex-col items-center gap-2 cursor-pointer group flex-shrink-0"
          >
            {/* Story Ring */}
            <div className="relative p-[3px] rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 group-hover:scale-110 transition-transform duration-200">
              <div className="p-[2px] rounded-full bg-black">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden relative">
                  <Image
                    src={story.image}
                    fill
                    alt={story.name}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            {/* Username */}
            <span className="text-white text-xs md:text-sm font-medium max-w-[80px] truncate text-center">
              {story.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;
