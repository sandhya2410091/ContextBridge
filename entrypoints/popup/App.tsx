import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-5 font-sans">
      <h1 className="text-xl font-black text-indigo-400 border-b border-slate-800 pb-2 tracking-wide">
        WXT + React + TWv4
      </h1>
      
      <div className="mt-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
        <p className="text-xs text-slate-400 mb-3">
          If you see a dark background and this styled button, Tailwind is working!
        </p>
        <button 
          onClick={() => setCount((c) => c + 1)}
          className="w-full px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold shadow-md transition-all cursor-pointer"
        >
          Count is: {count}
        </button>
      </div>
    </div>
  );
}