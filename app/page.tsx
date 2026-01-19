'use client';

import { useState, useEffect, Suspense } from 'react';
import CryptoJS from 'crypto-js';
import { useSearchParams } from 'next/navigation';

// --- KOMPONEN UTAMA ---
function CipherApp() {
  const searchParams = useSearchParams();

  // --- STATE SYSTEM ---
  const [hasStarted, setHasStarted] = useState(false); // State untuk Landing Page
  const [incomingMessage, setIncomingMessage] = useState(false); // Deteksi pesan masuk

  // State Aplikasi Utama
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [useManualKey, setUseManualKey] = useState(false);
  const [manualKey, setManualKey] = useState('');
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [autoKey, setAutoKey] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [isTyping, setIsTyping] = useState(false);
  const [notification, setNotification] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);

  // --- 1. INITIALIZATION & URL HANDLING ---
  useEffect(() => {
    // Generate Auto Key
    const randomK = generateRandomKey(16);
    setAutoKey(randomK);

    // Cek URL untuk Shared Link
    const urlData = searchParams.get('data');
    if (urlData) {
      setIncomingMessage(true); // Ubah tampilan tombol landing page
      setMode('decrypt');
      setInputText(urlData);
      setUseManualKey(true);
    }
  }, [searchParams]);

  // --- 2. LOGIKA TIMER ---
  useEffect(() => {
    if (useManualKey || !hasStarted) return; // Timer pause jika belum masuk
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setAutoKey(generateRandomKey(16));
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [useManualKey, hasStarted]);

  // --- 3. PASSWORD STRENGTH ---
  useEffect(() => {
    if (!manualKey) { setPasswordStrength(0); return; }
    let score = 0;
    if (manualKey.length > 4) score++;
    if (manualKey.length > 8) score++;
    if (/[A-Z]/.test(manualKey) && /[0-9]/.test(manualKey)) score++;
    if (/[^A-Za-z0-9]/.test(manualKey)) score++;
    setPasswordStrength(Math.min(score, 4));
  }, [manualKey]);

  // --- 4. CORE CRYPTO LOGIC ---
  useEffect(() => {
    if (inputText) setIsTyping(true);
    const typingTimeout = setTimeout(() => setIsTyping(false), 500);

    const processText = () => {
      const activeKey = useManualKey ? manualKey : autoKey;
      if (!inputText || !activeKey) {
        if (mode === 'encrypt') setOutputText('');
        return;
      }
      try {
        if (mode === 'encrypt') {
          const encrypted = CryptoJS.AES.encrypt(inputText, activeKey).toString();
          setOutputText(encrypted);
        } else {
          const bytes = CryptoJS.AES.decrypt(inputText, activeKey);
          const originalText = bytes.toString(CryptoJS.enc.Utf8);
          if (originalText) setOutputText(originalText);
          else setOutputText('');
        }
      } catch (e) { setOutputText(''); }
    };

    processText();
    return () => clearTimeout(typingTimeout);
  }, [inputText, mode, autoKey, manualKey, useManualKey]);

  // --- ACTIONS ---
  const copyToClipboard = () => {
    if(!outputText) return;
    navigator.clipboard.writeText(outputText);
    showToast('Copied Result!');
  }

  const generateShareLink = () => {
    if (!outputText || mode !== 'encrypt') return;
    const baseUrl = window.location.origin + window.location.pathname;
    const encodedData = encodeURIComponent(outputText);
    const fullUrl = `${baseUrl}?data=${encodedData}`;
    navigator.clipboard.writeText(fullUrl);
    showToast('Link created & copied!');
  }

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 2000);
  }

  const generateRandomKey = (length: number) => {
    const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  // --- RENDER ---
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-950 p-4 font-sans text-neutral-200 overflow-hidden relative">
      
      {/* ================= LANDING PAGE (SPLASH SCREEN) ================= */}
      <div 
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black transition-transform duration-1000 ease-in-out
        ${hasStarted ? '-translate-y-full' : 'translate-y-0'}`}
      >
        {/* Background Grid Decoration */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        
        {/* Glowing Orb */}
        <div className="absolute w-64 h-64 bg-cyan-600/20 rounded-full blur-[80px] animate-pulse"></div>

        <div className="relative z-10 text-center space-y-6 p-4">
          <div className="inline-block mb-4">
             <div className="flex items-center justify-center w-16 h-16 bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl mb-4 mx-auto">
               <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
             </div>
             <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-2">
               Cipher<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Flow</span>
             </h1>
             <p className="text-neutral-500 text-sm md:text-base tracking-widest uppercase">Military Grade Encryption</p>
          </div>

          <div className="h-4"></div>

          <button 
            onClick={() => setHasStarted(true)}
            className={`group relative px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 active:scale-95
            ${incomingMessage 
               ? 'bg-violet-600 text-white hover:bg-violet-500 shadow-[0_0_20px_rgba(124,58,237,0.5)]' 
               : 'bg-white text-black hover:bg-cyan-50 shadow-[0_0_20px_rgba(255,255,255,0.3)]'}`}
          >
            <span className="relative z-10 flex items-center gap-2">
              {incomingMessage ? '🔓 Decrypt Incoming Message' : 'Initialize System'}
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </span>
          </button>
          
          {incomingMessage && (
             <p className="text-violet-400 text-xs animate-pulse mt-2">● Encrypted data detected in URL</p>
          )}
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 text-neutral-600 text-xs">
          v2.0 • Secure Session • End-to-End
        </div>
      </div>


      {/* ================= MAIN APP ================= */}
      {/* (Ini adalah kode yang sama seperti sebelumnya, dibungkus div) */}
      <div className={`w-full max-w-2xl transition-opacity duration-1000 delay-500 ${hasStarted ? 'opacity-100' : 'opacity-0'}`}>
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl p-6 md:p-8 relative overflow-hidden">
          
          <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-[100px] opacity-20 pointer-events-none transition-colors duration-700
            ${useManualKey ? 'bg-violet-600' : 'bg-cyan-600'}`}></div>

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tighter">
                <span className={`bg-clip-text text-transparent bg-gradient-to-r transition-colors duration-500
                  ${useManualKey ? 'from-violet-400 to-fuchsia-400' : 'from-cyan-400 to-blue-500'}`}>
                  Cipher
                </span>
                Flow
              </h1>
            </div>

            <div className="flex bg-black/40 p-1 rounded-xl border border-neutral-800">
              <button 
                onClick={() => { setMode('encrypt'); setInputText(''); setOutputText(''); }}
                className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${mode === 'encrypt' ? 'bg-neutral-800 text-white shadow' : 'text-neutral-500 hover:text-neutral-300'}`}
              >
                Encrypt
              </button>
              <button 
                onClick={() => { setMode('decrypt'); setInputText(''); setOutputText(''); }}
                className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${mode === 'decrypt' ? 'bg-neutral-800 text-white shadow' : 'text-neutral-500 hover:text-neutral-300'}`}
              >
                Decrypt
              </button>
            </div>
          </div>

          {/* CONTROLS */}
          <div className="relative z-10 mb-6 p-5 bg-neutral-950/50 border border-neutral-800/50 rounded-2xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Config</span>
              <label className="flex items-center gap-3 cursor-pointer group">
                <span className={`text-xs transition-colors ${!useManualKey ? 'text-cyan-400' : 'text-neutral-600'}`}>Auto</span>
                <div 
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 flex items-center ${useManualKey ? 'bg-violet-900/50 ring-1 ring-violet-500/50' : 'bg-cyan-900/50 ring-1 ring-cyan-500/50'}`}
                  onClick={() => setUseManualKey(!useManualKey)}
                >
                   <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ${useManualKey ? 'translate-x-6' : 'translate-x-0'}`}></div>
                </div>
                <span className={`text-xs transition-colors ${useManualKey ? 'text-violet-400' : 'text-neutral-600'}`}>Manual</span>
              </label>
            </div>

            {!useManualKey ? (
              <div>
                <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-1000 ease-linear" style={{ width: `${(timeLeft / 60) * 100}%` }}></div>
                </div>
                <p className="text-[10px] text-cyan-500/70 font-mono text-right">RESET: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</p>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <input 
                  type="text" 
                  value={manualKey}
                  onChange={(e) => setManualKey(e.target.value)}
                  placeholder="Enter Password..."
                  className="w-full bg-neutral-900 border border-neutral-700 focus:border-violet-500 rounded-lg px-4 py-3 text-sm text-violet-100 placeholder-neutral-600 outline-none transition-colors"
                />
                <div className="flex gap-1 mt-2 h-1">
                  <div className={`flex-1 rounded-full transition-colors duration-500 ${passwordStrength >= 1 ? 'bg-red-500' : 'bg-neutral-800'}`}></div>
                  <div className={`flex-1 rounded-full transition-colors duration-500 ${passwordStrength >= 2 ? 'bg-yellow-500' : 'bg-neutral-800'}`}></div>
                  <div className={`flex-1 rounded-full transition-colors duration-500 ${passwordStrength >= 3 ? 'bg-green-500' : 'bg-neutral-800'}`}></div>
                  <div className={`flex-1 rounded-full transition-colors duration-500 ${passwordStrength >= 4 ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]' : 'bg-neutral-800'}`}></div>
                </div>
              </div>
            )}
          </div>

          {/* TEXT INPUT/OUTPUT */}
          <div className="grid gap-4 relative z-10">
            <div className="group relative">
              <textarea
                className={`w-full h-32 p-4 rounded-2xl bg-black/40 border text-sm transition-all resize-none outline-none
                  ${useManualKey ? 'focus:border-violet-500/50 border-neutral-800' : 'focus:border-cyan-500/50 border-neutral-800'}
                  text-neutral-200 placeholder-neutral-700`}
                placeholder={mode === 'encrypt' ? "Type message..." : "Paste ciphertext..."}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              ></textarea>
              <div className={`absolute top-4 right-4 w-2 h-2 rounded-full transition-all duration-300 ${isTyping ? (useManualKey ? 'bg-violet-500' : 'bg-cyan-500') : 'opacity-0'}`}></div>
            </div>

            <div className="flex items-center justify-between text-xs text-neutral-500 px-1">
               <span>Output</span>
               {notification && <span className="text-emerald-400 font-bold animate-pulse">{notification}</span>}
            </div>

            <div className="relative">
               <textarea
                readOnly
                className={`w-full h-36 p-5 rounded-2xl bg-neutral-950 border border-neutral-800 text-xs font-mono leading-relaxed resize-none outline-none
                  ${outputText ? (useManualKey ? 'text-violet-300' : 'text-cyan-300') : 'text-neutral-700'}`}
                value={outputText || "Waiting for data..."}
              ></textarea>

              {outputText && (
                <div className="absolute bottom-4 right-4 flex gap-2">
                  {mode === 'encrypt' && (
                    <button 
                      onClick={generateShareLink}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 text-xs font-medium transition-all active:scale-95"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                      Link
                    </button>
                  )}
                  <button 
                    onClick={copyToClipboard}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all active:scale-95
                      ${useManualKey ? 'bg-violet-900/30 border-violet-500/30 text-violet-300' : 'bg-cyan-900/30 border-cyan-500/30 text-cyan-300'}`}
                  >
                    COPY
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>}>
      <CipherApp />
    </Suspense>
  );
}