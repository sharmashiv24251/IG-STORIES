"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const Page = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const stories = [
    {
      image:
        "https://plus.unsplash.com/premium_photo-1766341850481-5bb38d040ab0?q=80&w=1935&auto=format&fit=crop",
      name: "SHIVANSH SHARMA",
    },
    {
      image:
        "https://images.unsplash.com/photo-1766366467962-685c0c081b70?q=80&w=1935&auto=format&fit=crop",
      name: "SHIVU",
    },
    {
      image:
        "https://plus.unsplash.com/premium_photo-1766749948134-00b50a01d755?q=80&w=1935&auto=format&fit=crop",
      name: "SHARMASHIV24251",
    },
    {
      image:
        "https://images.unsplash.com/photo-1766569590132-fb425d91d014?q=80&w=1527&auto=format&fit=crop",
      name: "FRONTEND DEV",
    },
  ];

  const story = stories[currentIndex];
  const prevStory = stories[currentIndex - 1];
  const nextStory = stories[currentIndex + 1];

  useEffect(() => {
    setIsLoading(true);
  }, [currentIndex]);

  useEffect(() => {
    if (currentIndex >= stories.length - 1) return;

    const timer = setTimeout(goToNext, 5000);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  const goToNext = () => {
    setCurrentIndex((i) => {
      if (i >= stories.length - 1) return i;
      return i + 1;
    });
  };

  const goToPrev = () => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <div className="h-[90%] max-w-[90%] aspect-[9/16] bg-white rounded-2xl overflow-hidden relative">
        {isLoading && (
          <div className="absolute inset-0 z-20 flex items-center justify-center backdrop-blur-xl">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-white/30 border-t-white" />
          </div>
        )}
        <Image
          src={story.image}
          fill
          alt="story"
          className="object-cover"
          priority
          onLoadingComplete={() => setIsLoading(false)}
        />

        {prevStory && (
          <Image
            src={prevStory.image}
            alt="preload-prev"
            width={1}
            height={1}
            className="hidden"
          />
        )}

        {nextStory && (
          <Image
            src={nextStory.image}
            alt="preload-next"
            width={1}
            height={1}
            className="hidden"
            priority
          />
        )}
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black to-transparent">
          <div className="mt-10 ml-5 text-white text-4xl">{story.name}</div>
        </div>

        <div className="absolute left-0 h-full w-[25%]" onClick={goToPrev} />

        <div className="absolute right-0 h-full w-[25%]" onClick={goToNext} />

        <div className="absolute top-0 left-0 right-0 h-10 flex items-center justify-center">
          <div className="flex gap-2 w-full">
            {stories.map((_, index) => (
              <Indicator
                key={index}
                isFilled={index < currentIndex}
                isFilling={index === currentIndex}
                isUnfilled={index > currentIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;

const Indicator = ({
  isFilled,
  isFilling,
  isUnfilled,
}: {
  isFilled: boolean;
  isFilling: boolean;
  isUnfilled: boolean;
}) => {
  return (
    <div className="h-1 w-full bg-white/30 overflow-hidden">
      {isFilled && <div className="h-full w-full bg-white" />}

      {isFilling && (
        <div
          className="h-full bg-white animate-fill"
          style={{
            width: "0%",
          }}
        />
      )}

      {isUnfilled && <div className="h-full w-0 bg-transparent" />}
    </div>
  );
};
