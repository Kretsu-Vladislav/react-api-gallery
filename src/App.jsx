import React from "react";
import Gallery from "./components/Gallery";

function App() {
  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <header className="max-w-5xl mx-auto px-4 mb-4 text-center sm:text-left">
        <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight">
          React Photo Station
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Лабораторна робота №17 • Робота з асинхронним REST API
        </p>
      </header>
      
      <main>
        <Gallery />
      </main>
    </div>
  );
}

export default App;