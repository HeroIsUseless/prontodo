"use client";

import { useState, useEffect } from "react";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  isEditing?: boolean;
}

type ThemeType = "pronhub" | "word" | "twitter";

const THEMES = {
  pronhub: {
    name: "PronHub",
    title: "PronTodo - Get Rewarded",
    logoText: "Pron",
    logoAccent: "Todo",
    bg: "bg-black",
    text: "text-white",
    primary: "bg-[#ff9000]",
    primaryHover: "hover:bg-[#ffad33]",
    primaryText: "text-black",
    border: "border-[#ff9000]",
    inputBg: "bg-[#1b1b1b]",
    inputText: "text-white",
    inputBorder: "border-[#1b1b1b]",
    inputFocusBorder: "focus:border-[#ff9000]",
    todoBg: "bg-[#1b1b1b]",
    todoHover: "hover:bg-[#252525]",
    mutedFn: (completed: boolean) => completed ? "text-gray-500 line-through" : "text-white",
  },
  word: {
    name: "Word",
    title: "Document1 - Word",
    logoText: "Word",
    logoAccent: "Todo",
    bg: "bg-[#f3f2f1]",
    text: "text-[#252423]",
    primary: "bg-[#2b579a]",
    primaryHover: "hover:bg-[#1e4075]",
    primaryText: "text-white",
    border: "border-[#2b579a]",
    inputBg: "bg-white",
    inputText: "text-[#252423]",
    inputBorder: "border-gray-300",
    inputFocusBorder: "focus:border-[#2b579a]",
    todoBg: "bg-white",
    todoHover: "hover:bg-gray-50",
    mutedFn: (completed: boolean) => completed ? "text-gray-400 line-through" : "text-[#252423]",
  },
  twitter: {
    name: "Twitter",
    title: "Home / X",
    logoText: "Twit",
    logoAccent: "Todo",
    bg: "bg-white",
    text: "text-[#0f1419]",
    primary: "bg-[#1d9bf0]",
    primaryHover: "hover:bg-[#1a8cd8]",
    primaryText: "text-white",
    border: "border-[#1d9bf0]",
    inputBg: "bg-[#eff3f4]",
    inputText: "text-[#0f1419]",
    inputBorder: "border-transparent",
    inputFocusBorder: "focus:border-[#1d9bf0]",
    todoBg: "bg-white",
    todoHover: "hover:bg-gray-50",
    mutedFn: (completed: boolean) => completed ? "text-gray-400 line-through" : "text-[#0f1419]",
  }
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  
  // Settings State
  const [showSettings, setShowSettings] = useState(false);
  const [rewardUrl, setRewardUrl] = useState("https://www.pornhub.com");
  const [currentTheme, setCurrentTheme] = useState<ThemeType>("pronhub");

  // Load from local storage on mount
  useEffect(() => {
    setIsMounted(true);
    const savedTodos = localStorage.getItem("prontodo-items");
    const savedUrl = localStorage.getItem("prontodo-url");
    const savedTheme = localStorage.getItem("prontodo-theme");

    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (e) {
        console.error("Failed to load todos", e);
      }
    }
    if (savedUrl) setRewardUrl(savedUrl);
    if (savedTheme && Object.keys(THEMES).includes(savedTheme)) {
      setCurrentTheme(savedTheme as ThemeType);
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    if (isMounted) {
     localStorage.setItem("prontodo-items", JSON.stringify(todos));
    }
  }, [todos, isMounted]);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("prontodo-url", rewardUrl);
      localStorage.setItem("prontodo-theme", currentTheme);
      document.title = THEMES[currentTheme].title;

      // Update Favicon
      const link = (document.querySelector("link[rel*='icon']") as HTMLLinkElement) || document.createElement('link');
      link.type = 'image/x-icon';
      link.rel = 'shortcut icon';
      link.href = currentTheme === 'pronhub' ? '/favicon.ico' : '/logo.ico';
      if (!link.parentNode) {
         document.head.appendChild(link);
      }
    }
  }, [rewardUrl, currentTheme, isMounted]);

  const addTodo = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: inputText.trim(),
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setInputText("");
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((t) => {
        if (t.id === id) {
          const newCompleted = !t.completed;
          if (newCompleted) {
            // Reward logic
            window.open(rewardUrl, "_blank");
          }
          return { ...t, completed: newCompleted };
        }
        return t;
      })
    );
  };

  const startEditing = (id: string) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, isEditing: true } : t))
    );
  };

  const saveEditing = (id: string, newText: string) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, text: newText, isEditing: false } : t
      )
    );
  };

  const cancelEditing = (id: string) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, isEditing: false } : t))
    );
  };

  if (!isMounted) {
    return null;
  }

  const theme = THEMES[currentTheme];

  return (
    <main className={`min-h-screen ${theme.bg} ${theme.text} flex flex-col items-center py-20 px-4 font-sans transition-colors duration-300`}>
      {/* Logo */}
      <div className="mb-12 text-5xl font-bold tracking-tighter select-none">
        <span className={currentTheme === 'pronhub' ? 'text-white' : (currentTheme === 'word' ? 'text-[#2b579a]' : 'text-[#1d9bf0]')}>
          {theme.logoText}
        </span>
        <span className={`${theme.primary} ${theme.primaryText} px-2 py-0.5 rounded ml-1`}>
           {theme.logoAccent}
        </span>
      </div>

      {/* Input Area */}
      <form onSubmit={addTodo} className="w-full max-w-xl flex gap-x-2 mb-10">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Search or enter a new todo..."
          className={`flex-1 ${theme.inputBg} border-2 ${theme.inputBorder} ${theme.inputText} px-4 py-3 rounded text-lg focus:outline-none ${theme.inputFocusBorder} focus:bg-transparent transition-colors`}
        />
        <button
          type="submit"
          className={`${theme.primary} ${theme.primaryText} font-bold px-6 py-3 rounded text-lg ${theme.primaryHover} transition-colors uppercase tracking-wide`}
        >
          Add
        </button>
        <button
          type="button"
          onClick={() => setShowSettings(true)}
          className={`flex items-center justify-center ${theme.inputBg} ${theme.inputText} font-bold px-4 py-3 rounded text-lg border-2 ${theme.inputBorder} hover:opacity-80 transition-colors uppercase tracking-wide gap-1`}
          title="Settings & Help"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
             <circle cx="12" cy="12" r="10"></circle>
             <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
             <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        </button>

      </form>

      {/* Todo List */}
      <div className="w-full max-w-xl flex flex-col gap-y-3">
        {todos.length === 0 && (
          <div className="text-center text-gray-500 mt-10 text-lg">
            No videos... I mean todos, yet.
          </div>
        )}
        
        {todos.map((todo) => (
          <div
            key={todo.id}
            className={`flex items-center justify-between ${theme.todoBg} p-4 rounded ${theme.todoHover} transition-colors overflow-hidden border border-transparent shadow-sm`}
          >
            {todo.isEditing ? (
              <div className="flex w-full gap-2">
                 <input
                  type="text"
                  defaultValue={todo.text}
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      saveEditing(todo.id, e.currentTarget.value);
                    } else if (e.key === "Escape") {
                      cancelEditing(todo.id);
                    }
                  }}
                  onBlur={(e) => saveEditing(todo.id, e.currentTarget.value)}
                  className={`flex-1 ${theme.inputBg} ${theme.inputText} px-2 py-1 rounded border ${theme.border} outline-none`}
                />
              </div>
            ) : (
              <>
                <div className="flex items-center flex-1 gap-x-3 overflow-hidden">
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                      todo.completed
                        ? `${theme.primary} ${theme.border}`
                        : `border-gray-500 hover:${theme.border}`
                    }`}
                  >
                    {todo.completed && (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`w-4 h-4 ${theme.primaryText}`}
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </button>
                  <span
                    onClick={() => startEditing(todo.id)}
                    className={`text-lg truncate cursor-pointer select-none ${theme.mutedFn(todo.completed)}`}
                  >
                    {todo.text}
                  </span>
                </div>

                <div className="flex items-center gap-x-2 ml-4">
                  <button
                    onClick={() => startEditing(todo.id)}
                    className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                    title="Edit"
                  >
                     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                     </svg>
                  </button>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-1"
                    title="Delete"
                  >
                     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18"></path>
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                     </svg>
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <footer className="mt-20 text-gray-600 text-sm">
         &copy; 2024 {theme.name}Todo. All actions are rewarded.
      </footer>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
           <div className={`w-full max-w-md ${currentTheme === 'pronhub' ? 'bg-[#1b1b1b] text-white' : 'bg-white text-gray-900'} rounded-lg shadow-xl p-6 relative`}>
             <button 
               onClick={() => setShowSettings(false)}
               className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
             >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
             </button>
             
             <h2 className={`text-2xl font-bold mb-6 ${currentTheme === 'pronhub' ? 'text-white' : 'text-gray-900'}`}>Settings & Help</h2>
             
             <div className="space-y-6">
                <div>
                   <h3 className="text-lg font-semibold mb-2">How it works? seriously?</h3>
                   <ul className="list-disc pl-5 space-y-1 text-sm opacity-80">
                      <li>Type the boring thing you need to do.</li>
                      <li>Finish it (actually finish it, don't cheat).</li>
                      <li>Click the checkbox and get redirected to your reward url instantly.</li>
                      <li>Repeat until you feel drained... of work.</li>
                   </ul>
                </div>

                <div>
                   <h3 className="text-lg font-semibold mb-2">Reward URL</h3>
                   <p className="text-sm opacity-70 mb-2">The site to open when you complete a task.</p>
                   <input 
                      type="text" 
                      value={rewardUrl}
                      onChange={(e) => setRewardUrl(e.target.value)}
                      className={`w-full p-2 rounded border ${currentTheme === 'pronhub' ? 'bg-black border-gray-700 text-white' : 'bg-gray-50 border-gray-300 text-black'}`}
                   />
                </div>

                <div>
                   <h3 className="text-lg font-semibold mb-2">Theme</h3>
                   <p className="text-sm opacity-70 mb-2">Choose a safe-for-work theme if needed.</p>
                   <div className="grid grid-cols-3 gap-2">
                      <button 
                        onClick={() => setCurrentTheme('pronhub')}
                        className={`p-2 rounded border-2 text-center text-sm font-bold ${currentTheme === 'pronhub' ? 'border-[#ff9000] bg-[#1b1b1b] text-white' : 'border-gray-200 bg-gray-100 text-gray-500'}`}
                      >
                        Pron
                      </button>
                      <button 
                        onClick={() => setCurrentTheme('word')}
                        className={`p-2 rounded border-2 text-center text-sm font-bold ${currentTheme === 'word' ? 'border-[#2b579a] bg-white text-[#2b579a]' : 'border-gray-200 bg-gray-100 text-gray-500'}`}
                      >
                        Word
                      </button>
                      <button 
                        onClick={() => setCurrentTheme('twitter')}
                        className={`p-2 rounded border-2 text-center text-sm font-bold ${currentTheme === 'twitter' ? 'border-[#1d9bf0] bg-white text-[#1d9bf0]' : 'border-gray-200 bg-gray-100 text-gray-500'}`}
                      >
                        X
                      </button>
                   </div>
                </div>
             </div>
             
             <div className="mt-8 flex justify-end">
                <button 
                   onClick={() => setShowSettings(false)}
                   className={`px-4 py-2 rounded font-medium ${theme.primary} ${theme.primaryText}`}
                >
                   Done
                </button>
             </div>
           </div>
        </div>
      )}
    </main>
  );
}
