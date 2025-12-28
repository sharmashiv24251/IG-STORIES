"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const STORY_DURATION = 5000; // 5 seconds

interface Story {
  image: string;
  name: string;
}

interface StoryViewerProps {
  stories: Story[];
  initialIndex?: number;
  onClose?: () => void;
}

const StoryViewer = ({
  stories,
  initialIndex = 0,
  onClose,
}: StoryViewerProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isLoading, setIsLoading] = useState(true);

  const story = stories[currentIndex];
  const prevStory = stories[currentIndex - 1];
  const nextStory = stories[currentIndex + 1];

  useEffect(() => {
    setIsLoading(true);
  }, [currentIndex]);

  useEffect(() => {
    if (currentIndex >= stories.length - 1) return;

    const timer = setTimeout(goToNext, STORY_DURATION);

    return () => clearTimeout(timer);
  }, [currentIndex, stories.length]);

  const goToNext = () => {
    if (currentIndex >= stories.length - 1) {
      onClose?.();
      return;
    }
    setCurrentIndex((i) => i + 1);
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
          <div className="mt-10 mx-5 flex items-center justify-between">
            <div className="text-white text-4xl">{story.name}</div>
            {onClose && (
              <button
                onClick={onClose}
                className="text-white text-3xl font-light hover:opacity-70 transition-opacity"
              >
                ✕
              </button>
            )}
          </div>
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

export default StoryViewer;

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
