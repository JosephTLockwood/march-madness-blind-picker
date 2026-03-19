import { useState, useEffect } from 'react';

export default function RoundHeader({ roundName, onContinue }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <div className={`fixed inset-0 bg-court/90 flex items-center justify-center z-50 transition-opacity duration-500 ${show ? 'opacity-100' : 'opacity-0'}`}>
      <div className="animate-scale-in text-center">
        <div className="text-6xl mb-4">🏀</div>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-3">{roundName}</h2>
        <p className="text-gray-400 mb-8 text-lg">Get ready for the next round</p>
        <button
          onClick={onContinue}
          className="bg-accent hover:bg-accent-hover text-white font-bold py-4 px-10 rounded-xl text-lg transition-colors"
        >
          Continue Picking
        </button>
      </div>
    </div>
  );
}
