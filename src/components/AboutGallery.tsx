import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface AboutGalleryProps {
  onClose: () => void;
}

export function AboutGallery({ onClose }: AboutGalleryProps) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onClose}
            className="flex items-center text-white hover:text-white/80 transition-colors"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            Back
          </button>
          <div className="flex items-center">
            <img
              src="/icons/noun-magnifying-glass.svg"
              alt="About"
              className="h-8 w-8 mr-3 text-white filter invert"
            />
            <h1 className="text-3xl font-bold text-white font-['Space_Mono']">About/Credits</h1>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Welcome to Calligram!</h2>
            <p className="text-white text-lg leading-relaxed mb-6">
              Calligram is a free, open-source web application. Specifically, it is a React.js app that is written in TypeScript. The current version of this app was built using Bolt.new, the Vite development server, and the Tailwind CSS framework. Calligram was inspired by Kyle Mathews's Gatsbygram as well as Valere Jeantet's port of the original Casper theme for the Ghost blogging platform. Many thanks to Shane Celis for his advice and assistance. Calligram uses the Space Mono font by Colophon Foundry, which is included in the Google Fonts open-source library. Some of the icons come from the Lucide open-source icon library. The rest of the icons come from the Noun Project. Many thanks to the various artists and designers who made them. I would like to include the following specific credits:
            </p>
            <div className="text-white text-sm leading-relaxed text-left space-y-2">
              <p>Lomo lc-a by Flávio Santos from <a href="https://thenounproject.com/browse/icons/term/lomo-lc-a/" target="_blank" rel="noopener noreferrer" title="Lomo lc-a Icons" className="underline hover:text-white/80">Noun Project</a> (CC BY 3.0)</p>

              <p>helm wheel by Fathur Rachman from <a href="https://thenounproject.com/browse/icons/term/helm-wheel/" target="_blank" rel="noopener noreferrer" title="helm wheel Icons" className="underline hover:text-white/80">Noun Project</a> (CC BY 3.0)</p>

              <p>Drum Machine by Rafael Farias Leão from <a href="https://thenounproject.com/browse/icons/term/drum-machine/" target="_blank" rel="noopener noreferrer" title="Drum Machine Icons" className="underline hover:text-white/80">Noun Project</a> (CC BY 3.0)</p>

              <p>Lomokino Camera by Margot Gabel from <a href="https://thenounproject.com/browse/icons/term/lomokino-camera/" target="_blank" rel="noopener noreferrer" title="Lomokino Camera Icons" className="underline hover:text-white/80">Noun Project</a> (CC BY 3.0)</p>

              <p>Typewriter by Borja santos Lobo from <a href="https://thenounproject.com/browse/icons/term/typewriter/" target="_blank" rel="noopener noreferrer" title="Typewriter Icons" className="underline hover:text-white/80">Noun Project</a> (CC BY 3.0)</p>

              <p>Computer by Kim Sun Young from <a href="https://thenounproject.com/browse/icons/term/computer/" target="_blank" rel="noopener noreferrer" title="Computer Icons" className="underline hover:text-white/80">Noun Project</a> (CC BY 3.0)</p>

              <p>Walkie Talkie by Irene Merino from <a href="https://thenounproject.com/browse/icons/term/walkie-talkie/" target="_blank" rel="noopener noreferrer" title="Walkie Talkie Icons" className="underline hover:text-white/80">Noun Project</a> (CC BY 3.0)</p>

              <p>Magnifying Glass by Fath Yusuf Iskhaqy from <a href="https://thenounproject.com/browse/icons/term/magnifying-glass/" target="_blank" rel="noopener noreferrer" title="Magnifying Glass Icons" className="underline hover:text-white/80">Noun Project</a> (CC BY 3.0)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}