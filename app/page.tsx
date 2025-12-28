"use client";
import Image from "next/image";
import { useState } from "react";

const page = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const stories = [
    {
      image:
        "https://plus.unsplash.com/premium_photo-1766341850481-5bb38d040ab0?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "SHIVANSH SHARMA",
    },
    {
      image:
        "https://images.unsplash.com/photo-1766366467962-685c0c081b70?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "SHIVU",
    },
    {
      image:
        "https://plus.unsplash.com/premium_photo-1766749948134-00b50a01d755?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "SHARMASHIV24251",
    },
    {
      image:
        "https://images.unsplash.com/photo-1766569590132-fb425d91d014?q=80&w=1527&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "FRONTEND DEV",
    },
  ];

  const story = stories[currentIndex];
  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <div className="h-[90%] max-w-[90%] aspect-[9/16] bg-white rounded-2xl overflow-hidden relative">
        <Image src={story.image} fill alt="image" className="object-cover" />
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black to-transparent">
          <div className="mt-5 ml-5 text-white text-4xl">{story.name}</div>
        </div>
        <div
          className="absolute left-0 h-full w-[25%]"
          onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
        ></div>
        <div
          className="absolute right-0 h-full w-[25%]"
          onClick={() =>
            setCurrentIndex(Math.min(stories.length - 1, currentIndex + 1))
          }
        ></div>
      </div>
    </div>
  );
};

export default page;
