"use client";

import { useState } from 'react';

export function CreativePromptGenerator() {
  const prompts = [
    "Design a city where buildings grow like plants, powered by ambient light and sound.",
    "Write a short story about an AI that discovers true empathy through the lens of forgotten human memories.",
    "Compose a piece of music that combines the sounds of deep space with the rhythms of an ancient tribal drum circle.",
    "Illustrate a scene from a dream you had last night, but in the artistic style of a historical period you've never explored.",
    "Develop a new dance form that incorporates fluid, organic movements inspired by deep-sea creatures, performed by synchronized drones and human dancers.",
    "Create a blueprint for a device that translates pet emotions into complex, abstract light patterns.",
    "Write a speculative fiction piece about the last human librarian in a fully AI-curated digital archive.",
    "Design a sustainable fashion line using only recycled materials and AI-generated pattern variations.",
    "Compose a narrative poem from the perspective of a single pixel in an ever-evolving AI-generated artwork.",
    "Invent a new sport that blends physical activity with real-time AI analysis of strategy and player health."
  ];

  const [currentPrompt, setCurrentPrompt] = useState(
    "Click the button to generate a creative prompt!"
  );

  const generateNewPrompt = () => {
    const randomIndex = Math.floor(Math.random() * prompts.length);
    setCurrentPrompt(prompts[randomIndex]);
  };

  return (
    <div className="border border-gray-200 p-6 rounded-xl bg-white font-sans shadow-lg mb-8 text-center">
      <h3 className="mt-0 text-gray-800 text-xl md:text-2xl mb-4">
        Your Creative Spark:
      </h3>
      <p className="text-lg italic text-gray-600 min-h-[80px] flex items-center justify-center text-center leading-relaxed mb-5">
        {currentPrompt}
      </p>
      <button
        onClick={generateNewPrompt}
        className="
          bg-blue-600 text-white py-3 px-6 border-none rounded-full cursor-pointer
          text-base font-bold transition-all duration-300 ease-in-out
          shadow-md hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-lg
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50
        "
      >
        Generate New Prompt
      </button>
    </div>
  );
}