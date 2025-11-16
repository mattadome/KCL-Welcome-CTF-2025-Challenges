"use client";

import { useState } from 'react';

export function AIGeneratedTextDisplay({ hoeh }: { hoeh?: boolean }) {
  const [inputText, setInputText] = useState(
    "A cat sits on a mat. It dreams of fish."
  );
  const [generatedText, setGeneratedText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [flag, setFlag] = useState(hoeh ? process.env.NEXT_PUBLIC_FLAG! : "");

  const simulateAIGeneration = (input: string) => {
    setIsGenerating(true);
    setGeneratedText("Simulating AI generation... please wait.");

    // Simulate AI processing delay
    setTimeout(() => {
      let result = input;
      const lowerInput = input.toLowerCase();

      if (lowerInput.includes("cat")) {
        result += "\n\nThe feline creature, with eyes like shimmering emeralds, purred contentedly, a soft rumble echoing through its small, warm body. Its whiskers twitched with delicate anticipation, mirroring the restless, silent dance of the goldfish it envisioned in its slumber – a graceful, aquatic ballet performed in the depths of its dreams. The humble mat, its temporary kingdom, felt soft and inviting beneath its velvet paws, a perfect stage for its nightly reveries.";
      } else if (lowerInput.includes("dream")) {
        result += "\n\nWithin the intricate labyrinth of its unconscious mind, a vivid and intricate tableau unfolded. Images, sensations, and half-forgotten desires wove together with ethereal grace, creating a rich tapestry of surreal beauty and profound, hidden meaning. It was a realm where the impossible became fleetingly real, just beyond the grasp of waking thought, a playground for the subconscious.";
      } else if (lowerInput.includes("future")) {
        result += "\n\nPeering into the veiled tapestry of tomorrow, possibilities shimmered like heat haze on a distant horizon. Innovations bloomed with rapid fervor, societal structures shifted and evolved, and humanity grappled with both grand challenges and exhilarating triumphs yet unimagined. The future, an ever-unfolding narrative, beckoned with a compelling blend of promise and profound uncertainty, inviting us to shape its unfolding.";
      } else if (lowerInput.includes("tree")) {
        result += "\n\nThe venerable tree, a silent sentinel, stretched its ancient, gnarled branches towards the heavens, its leaves whispering secrets to the passing breeze. Its roots, like subterranean rivers, anchored it deeply to the earth, drawing sustenance from hidden depths. It stood as a testament to enduring life, a natural monument breathing quiet strength into the landscape around it, nurturing countless forms of life beneath its expansive canopy.";
      } else {
        result += "\n\nExpanding upon this simple observation, layers of potential meaning begin to emerge, like ripples spreading across a calm pond. The ordinary becomes extraordinary when viewed through a lens of contemplative thought, inviting deeper exploration into its inherent qualities and connections to the broader, intricate world around us. What hidden narratives and subtle truths lie patiently beneath the surface of this seemingly straightforward statement?";
      }
      setGeneratedText(result);
      setIsGenerating(false);
      setFlag(lowerInput);
    }, 3000); // Simulate a 3-second generation time for a more realistic feel
  };

  return (
    <div className="border border-gray-200 p-6 rounded-xl bg-white font-sans shadow-lg mb-8">
      <h3 className="mt-0 text-gray-800 text-xl md:text-2xl mb-4">
        AI-Assisted Text Expansion:
      </h3>
      <div className="mb-5">
        <label htmlFor="inputText" className="block mb-2 font-bold text-gray-700">
          Your Starting Idea:
        </label>
        <textarea
          id="inputText"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={5}
          className="
            w-full p-2.5 border border-gray-300 rounded-lg resize-y text-base
            leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500
          "
          placeholder="Enter some text for AI to expand upon..."
        />
      </div>
      <button
        onClick={() => simulateAIGeneration(inputText)}
        disabled={isGenerating}
        className={`
          ${isGenerating ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 shadow-md hover:shadow-lg'}
          text-white py-3 px-6 border-none rounded-full font-bold transition-all duration-300 ease-in-out mb-6
          text-base focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50
        `}
      >
        {isGenerating ? "Simulating AI..." : "Expand with AI"}
      </button>

      {generatedText && (
        <div className="mt-6 p-5 border border-dashed border-green-300 bg-green-50 rounded-lg shadow-inner">
          <h4 className="mt-0 text-green-700 text-lg mb-3">
            AI&apos;s Expanded Vision:
          </h4>
          <p className="whitespace-pre-wrap font-serif leading-relaxed text-gray-700 text-base md:text-lg">
            {generatedText}
          </p>
        </div>
      )}
    </div>
  );
}