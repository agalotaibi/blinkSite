import React, { useState, useEffect } from 'react'
import {


  Eye,
  Camera,
  Bell,
  ShieldCheck,
  Zap,
  Cpu,
  Lock,
  ChevronDown,
  Download,
  Play,
  Square,
  CheckCircle2,
  Clock,
  Activity,
  Sparkles,
  Sliders,
  Laptop,
  Check,
  ExternalLink,
  Info
} from 'lucide-react'

// App Store Official URL
const APP_STORE_URL = "https://apps.apple.com/sa/app/blink-eyes-care/id6794907449?mt=12"

// --- Apple Logo SVG Component ---
function AppleLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 170 170" fill="currentColor">
      <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.59-7.71-11.66-14.01-6.19-9.58-11.03-20.67-14.53-33.25-3.5-12.59-5.25-24.36-5.25-35.34 0-14.78 3.75-27.18 11.26-37.19 7.51-10.01 17.1-15.12 28.77-15.34 5.34 0 11.07 1.36 17.2 4.08 6.13 2.72 10.15 4.13 12.06 4.13 1.52 0 5.65-1.47 12.39-4.41 6.74-2.94 12.44-4.25 17.1-3.92 13.06.65 23.33 5.49 30.82 14.51-11.53 6.96-17.18 16.64-16.96 29.04.22 9.79 3.97 17.94 11.26 24.47 7.29 6.53 16.04 10.23 26.25 11.1-2.39 7.18-5.22 14.36-8.49 21.54zm-28.53-108.4c0 7.07-2.61 13.7-7.83 19.89-5.22 6.2-11.69 9.89-19.41 11.09-.22-.87-.33-1.85-.33-2.94 0-6.96 2.77-13.81 8.32-20.55 5.55-6.74 12.18-10.66 19.89-11.75.22 1.41.36 2.83.36 4.26z" />
    </svg>
  )
}

// --- Eye Logo SVG Component ---
function EyeLogo({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9] p-2 shadow-lg shadow-purple-900/40 ${className}`}>
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-white stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Closed/Blinking Eyelash Icon matching UI */}
        <path d="M2 12s3-6 10-6 10 6 10 6" fill="none" opacity="0.3" />
        <path d="M2 12c1.5 3 4.5 5 10 5s8.5-2 10-5" fill="none" strokeWidth="2.2" />
        <line x1="6" y1="16" x2="4.5" y2="18.5" strokeWidth="2" />
        <line x1="10" y1="17.5" x2="9.5" y2="20.5" strokeWidth="2" />
        <line x1="14" y1="17.5" x2="14.5" y2="20.5" strokeWidth="2" />
        <line x1="18" y1="16" x2="19.5" y2="18.5" strokeWidth="2" />
      </svg>
    </div>
  )
}

// --- Interactive macOS App Mockup Component (Matching exact user screenshot) ---
function MacAppPreview() {
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [selectedMode, setSelectedMode] = useState<'camera' | 'reminder'>('camera')
  const [threshold, setThreshold] = useState<3 | 4 | 5>(3)
  const [totalReminders, setTotalReminders] = useState(14)
  const [secondsElapsed, setSecondsElapsed] = useState(0)
  const [healthStatus, setHealthStatus] = useState<'Healthy' | 'Blink Needed'>('Healthy')
  const [isBlinking, setIsBlinking] = useState(false)

  // Simulation timer for stats when monitoring is active
  useEffect(() => {
    if (!isMonitoring) return

    const interval = setInterval(() => {
      setSecondsElapsed((prev) => {
        const next = prev + 1
        // Trigger simulated blink when reaching threshold
        if (next >= threshold) {
          setIsBlinking(true)
          setTimeout(() => setIsBlinking(false), 300)
          setTotalReminders((r) => r + 1)
          return 0
        }
        return next
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isMonitoring, threshold])

  return (
    <div className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-purple-500/20 shadow-2xl bg-[#0D0B12] backdrop-blur-xl transition-all duration-300">
      {/* macOS Title Bar */}
      <div className="bg-[#14101E] px-4 py-3 border-b border-purple-900/20 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-red-600/30" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-yellow-600/30" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-green-600/30" />
          <span className="text-xs font-medium text-purple-300/40 ml-2 font-mono">Blink - Eyes Care — macOS Menu Bar App</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-[11px] text-zinc-500">v1.4.0 (Universal)</span>
        </div>
      </div>

      {/* Main macOS App UI Content matching image */}
      <div className="p-6 md:p-8 space-y-6 text-left selection:bg-purple-500/30">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <EyeLogo className="w-12 h-12" />
            <div>
              <div className="flex items-center space-x-3">
                <h3 className="text-xl font-bold text-white tracking-tight font-sans">Blink: Eyes Care</h3>
                {/* Active Status Badge */}
                <div
                  className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full border text-xs font-medium transition-all duration-300 ${
                    isMonitoring
                      ? 'bg-[#0D1F18] border-[#10B981]/50 text-[#10B981]'
                      : 'bg-zinc-800/80 border-zinc-700 text-zinc-400'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isMonitoring ? 'bg-[#10B981] animate-pulse' : 'bg-zinc-500'}`} />
                  <span>{isMonitoring ? 'Active' : 'Paused'}</span>
                </div>
              </div>
              <p className="text-xs text-purple-200/60 mt-0.5">Eye Strain Prevention & Blink Monitor</p>
            </div>
          </div>

          {/* Action Button: Stop / Start Monitoring */}
          <button
            onClick={() => setIsMonitoring(!isMonitoring)}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 text-white shadow-lg bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:from-[#8B5CF6] hover:to-[#7C3AED] active:scale-98 border border-purple-400/30 purple-btn-glow"
          >
            {isMonitoring ? (
              <>
                <Square className="w-4 h-4 fill-white" />
                <span>Stop Monitoring</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Start Monitoring</span>
              </>
            )}
          </button>
        </div>

        {/* Section 1: Select Mood / Mode */}
        <div className="bg-[#14101E] border border-white/5 rounded-2xl p-5 md:p-6 space-y-4">
          <h4 className="text-sm font-semibold text-zinc-200 tracking-wide">Select Mood</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Camera Mode Card */}
            <div
              onClick={() => setSelectedMode('camera')}
              className={`cursor-pointer rounded-xl p-4 transition-all duration-200 border relative ${
                selectedMode === 'camera'
                  ? 'bg-[#1C152B] border-[#7C3AED] shadow-lg shadow-purple-950/50'
                  : 'bg-[#14101E] border-white/5 hover:border-purple-500/30'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="mt-0.5">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                      selectedMode === 'camera' ? 'border-[#7C3AED] bg-[#7C3AED]' : 'border-zinc-500'
                    }`}
                  >
                    {selectedMode === 'camera' && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-white">Camera Mode</h5>
                  <p className="text-xs text-purple-200/60 mt-1 leading-relaxed">
                    Uses front camera AI to track real eye blinks
                  </p>
                </div>
              </div>
            </div>

            {/* Reminder (No Camera) Card */}
            <div
              onClick={() => setSelectedMode('reminder')}
              className={`cursor-pointer rounded-xl p-4 transition-all duration-200 border relative ${
                selectedMode === 'reminder'
                  ? 'bg-[#1C152B] border-[#7C3AED] shadow-lg shadow-purple-950/50'
                  : 'bg-[#14101E] border-white/5 hover:border-purple-500/30'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="mt-0.5">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                      selectedMode === 'reminder' ? 'border-[#7C3AED] bg-[#7C3AED]' : 'border-zinc-500'
                    }`}
                  >
                    {selectedMode === 'reminder' && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-white">Reminder (No Camera)</h5>
                  <p className="text-xs text-purple-200/60 mt-1 leading-relaxed">
                    No camera needed. Shows a gentle notch reminder on schedule.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Select blink threshold */}
        <div className="bg-[#14101E] border border-white/5 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h4 className="text-sm font-semibold text-zinc-200">Select blink threshold</h4>

          <div className="flex items-center space-x-3">
            <span className="text-xs text-purple-200/60 font-medium">Threshold:</span>

            <div className="flex items-center space-x-2">
              {/* 3 sec Option (Green Accent in screenshot) */}
              <button
                onClick={() => {
                  setThreshold(3)
                  setSecondsElapsed(0)
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-2 transition-all border ${
                  threshold === 3
                    ? 'bg-[#0D1F18] border-[#10B981] text-[#10B981] shadow-md shadow-emerald-950/50'
                    : 'bg-[#14101E] border-white/10 text-zinc-400 hover:border-zinc-600'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${threshold === 3 ? 'bg-[#10B981]' : 'bg-zinc-500'}`} />
                <span>3 sec</span>
              </button>

              {/* 4 sec Option (Indigo Accent) */}
              <button
                onClick={() => {
                  setThreshold(4)
                  setSecondsElapsed(0)
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-2 transition-all border ${
                  threshold === 4
                    ? 'bg-[#121629] border-[#6366F1] text-[#A5B4FC] shadow-md shadow-indigo-950/50'
                    : 'bg-[#14101E] border-white/10 text-zinc-400 hover:border-zinc-600'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${threshold === 4 ? 'bg-[#6366F1]' : 'bg-zinc-500'}`} />
                <span>4 sec</span>
              </button>

              {/* 5 sec Option (Purple Accent) */}
              <button
                onClick={() => {
                  setThreshold(5)
                  setSecondsElapsed(0)
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center space-x-2 transition-all border ${
                  threshold === 5
                    ? 'bg-[#1C152B] border-[#7C3AED] text-[#D8B4FE] shadow-md shadow-purple-950/50'
                    : 'bg-[#14101E] border-white/10 text-zinc-400 hover:border-zinc-600'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${threshold === 5 ? 'bg-[#7C3AED]' : 'bg-zinc-500'}`} />
                <span>5 sec</span>
              </button>
            </div>
          </div>
        </div>

        {/* Section 3: Stat Cards Grid (3 Cards matching UI colors) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Total Reminders (Blinks) */}
          <div className="bg-[#1C152B] border border-[#7C3AED]/40 rounded-2xl p-5 space-y-3 relative overflow-hidden transition-all hover:border-[#7C3AED]">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-lg bg-[#7C3AED]/30 flex items-center justify-center">
                <Eye className="w-3.5 h-3.5 text-[#C4B5FD]" />
              </div>
              <span className="text-xs font-semibold text-purple-200/80">Total Reminders (Blinks)</span>
            </div>
            <div className="text-4xl font-extrabold text-white tracking-tight pt-1 font-sans">
              {totalReminders}
            </div>
            {isBlinking && (
              <span className="absolute top-2 right-4 text-[10px] text-[#C4B5FD] font-mono animate-bounce">
                +1 Blink!
              </span>
            )}
          </div>

          {/* Card 2: Threshold Interval */}
          <div className="bg-[#121629] border border-[#6366F1]/40 rounded-2xl p-5 space-y-3 relative overflow-hidden transition-all hover:border-[#6366F1]">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-lg bg-[#6366F1]/30 flex items-center justify-center">
                <Clock className="w-3.5 h-3.5 text-[#A5B4FC]" />
              </div>
              <span className="text-xs font-semibold text-indigo-200/80">Threshold Interval</span>
            </div>
            <div className="text-4xl font-extrabold text-white tracking-tight pt-1 font-sans">
              {isMonitoring ? `${secondsElapsed} s` : '0 s'}
            </div>
            <div className="text-[11px] text-indigo-300/50">Target: {threshold}s</div>
          </div>

          {/* Card 3: Health Indicator */}
          <div className="bg-[#0D1F18] border border-[#10B981]/40 rounded-2xl p-5 space-y-3 relative overflow-hidden transition-all hover:border-[#10B981]">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-lg bg-[#10B981]/30 flex items-center justify-center">
                <Activity className="w-3.5 h-3.5 text-[#6EE7B7]" />
              </div>
              <span className="text-xs font-semibold text-emerald-200/80">Health Indicator</span>
            </div>
            <div className="text-4xl font-extrabold text-white tracking-tight pt-1 font-sans">
              {isMonitoring ? healthStatus : 'Paused'}
            </div>
            <div className="text-[11px] text-emerald-300/50">
              {isMonitoring ? 'Blink rate optimal' : 'Monitoring inactive'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// --- Main App Component ---
export default function App() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  const faqs = [
    {
      q: "Does Blink record or upload my camera feed anywhere?",
      a: "Never. Blink uses on-device Apple Neural Engine computer vision to analyze video frames purely in system RAM. Zero frames are ever written to disk or sent over a network. It runs 100% offline."
    },
    {
      q: "What if I prefer not to grant camera permissions?",
      a: "Blink features a dedicated 'Reminder (No Camera)' mode! In this mode, no camera access is requested. The app simply triggers gentle macOS notch reminders on your chosen interval."
    },
    {
      q: "Will Blink drain my Mac laptop battery?",
      a: "No. Blink is natively optimized for Apple Silicon (M1/M2/M3/M4) and Intel Macs, consuming less than 1% CPU in the background."
    },
    {
      q: "What are the recommended blink threshold settings?",
      a: "The standard healthy threshold is 3 to 4 seconds between blinks. You can adjust the threshold between 3s, 4s, or 5s directly from the menu bar UI."
    }
  ]

  return (
    <div className="min-h-screen bg-[#0B0910] text-[#E2E8F0] relative overflow-hidden font-sans">
      {/* Background Decorative Ambient Lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-[#7C3AED]/20 via-[#6D28D9]/10 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-[#10B981]/10 blur-[160px] pointer-events-none -z-10" />

      {/* --- Header / Navigation Bar --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0910]/80 backdrop-blur-xl border-b border-white/5 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group">
            <EyeLogo className="w-8 h-8 group-hover:scale-105 transition-transform" />
            <span className="font-extrabold text-lg tracking-tight text-white font-sans">
              Blink<span className="text-[#7C3AED] font-normal">: Eyes Care</span>
            </span>
          </a>

          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-zinc-400">
            <a href="#demo" className="hover:text-white transition-colors">App Preview</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#modes" className="hover:text-white transition-colors">Modes</a>
            <a href="#privacy" className="hover:text-white transition-colors">Privacy</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>

          {/* CTA Download Button */}
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-[#7C3AED] hover:bg-[#8B5CF6] transition-all shadow-md shadow-purple-950 border border-purple-400/20 group"
          >
            <AppleLogo className="w-3.5 h-3.5 fill-white" />
            <span>Mac App Store</span>
            <ExternalLink className="w-3 h-3 text-purple-200 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center relative">
        <div className="space-y-6 max-w-3xl mx-auto">


          {/* Top Pill */}
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#1C152B] border border-[#7C3AED]/50 text-xs font-medium text-purple-300 hover:border-[#7C3AED] hover:bg-[#251b3d] transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>Now Live on the Mac App Store ✦ Eye Strain & Blink Monitor</span>
            <ExternalLink className="w-3 h-3 text-purple-400" />
          </a>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Remember to <span className="purple-text-gradient">Blink.</span> <br />
            Protect Your Vision.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed font-normal max-w-2xl mx-auto">
            Blink - Eyes Care monitors your screen fatigue in real time on macOS, gently prompting you before eye strain sets in.
            Featuring AI front-camera blink tracking and scheduled notch reminders — 100% on-device & offline.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:from-[#8B5CF6] hover:to-[#7C3AED] transition-all shadow-xl shadow-purple-950/70 border border-purple-400/30 flex items-center justify-center space-x-3 purple-btn-glow group"
            >
              <AppleLogo className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="text-[10px] font-medium uppercase tracking-wider text-purple-200 leading-none">Download on the</div>
                <div className="text-sm font-bold text-white leading-tight">Mac App Store</div>
              </div>
            </a>
            <a
              href="#demo"
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-sm font-semibold text-zinc-300 bg-[#14101E] hover:bg-[#1C152B] transition-all border border-white/10 hover:border-purple-500/40 flex items-center justify-center space-x-2"
            >
              <Sliders className="w-4 h-4 text-purple-400" />
              <span>Try Interactive App Demo</span>
            </a>
          </div>

          {/* Specs note */}
          <div className="flex items-center justify-center space-x-6 text-xs text-zinc-500 pt-2 font-mono">
            <span className="flex items-center space-x-1">
              <Check className="w-3.5 h-3.5 text-[#10B981]" />
              <span>macOS 26.3+ (Tahoe)</span>
            </span>
            <span className="flex items-center space-x-1">
              <Check className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Apple Silicon & Intel</span>
            </span>
          </div>
        </div>

        {/* --- Interactive App Preview Section --- */}
        <div id="demo" className="mt-16 pt-6">
          <div className="text-center mb-6">
            <span className="text-xs font-semibold tracking-wider text-purple-400 uppercase">Live macOS Interface Preview</span>
            <p className="text-sm text-zinc-400 mt-1">Click buttons below to interact with the actual app UI structure and colors</p>
          </div>
          <MacAppPreview />
        </div>
      </section>

      {/* --- Key Features Grid --- */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-semibold tracking-widest text-[#7C3AED] uppercase">Built For Productivity & Vision Health</h2>
          <p className="text-3xl font-extrabold text-white tracking-tight">Everything you need to combat digital eye strain</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="glass-panel rounded-2xl p-6 space-y-4 hover:border-purple-500/30 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#7C3AED]/20 border border-[#7C3AED]/30 flex items-center justify-center text-[#C4B5FD] group-hover:scale-110 transition-transform">
              <Camera className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">AI Camera Mode Tracking</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Uses front camera computer vision to measure real eye blink frequency. Triggers gentle reminders only when your blinks drop.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="glass-panel rounded-2xl p-6 space-y-4 hover:border-purple-500/30 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/30 flex items-center justify-center text-[#A5B4FC] group-hover:scale-110 transition-transform">
              <Bell className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Scheduled Notch Reminders</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Prefer no camera? Enable Reminder Mode for non-intrusive notch notifications at regular interval schedules.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="glass-panel rounded-2xl p-6 space-y-4 hover:border-emerald-500/30 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#10B981]/20 border border-[#10B981]/30 flex items-center justify-center text-[#6EE7B7] group-hover:scale-110 transition-transform">
              <Sliders className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Custom Threshold Intervals</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Select between 3 sec, 4 sec, or 5 sec thresholds to match your personal screen focus routine and sensitivity.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="glass-panel rounded-2xl p-6 space-y-4 hover:border-emerald-500/30 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#10B981]/20 border border-[#10B981]/30 flex items-center justify-center text-[#6EE7B7] group-hover:scale-110 transition-transform">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Real-Time Health Diagnostic</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Instant feedback indicator showing 'Healthy' status or prompting quick rest breaks during long coding or design sessions.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="glass-panel rounded-2xl p-6 space-y-4 hover:border-purple-500/30 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#7C3AED]/20 border border-[#7C3AED]/30 flex items-center justify-center text-[#C4B5FD] group-hover:scale-110 transition-transform">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">100% Private & On-Device</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Zero video recording, zero network telemetry. Frames are processed entirely in Mac system RAM and immediately discarded.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="glass-panel rounded-2xl p-6 space-y-4 hover:border-indigo-500/30 transition-all duration-300 group">
            <div className="w-12 h-12 rounded-xl bg-[#6366F1]/20 border border-[#6366F1]/30 flex items-center justify-center text-[#A5B4FC] group-hover:scale-110 transition-transform">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Apple Silicon Native</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Engineered specifically for macOS with minimal memory footprint and negligible CPU/battery consumption.
            </p>
          </div>
        </div>
      </section>

      {/* --- Mode Breakdown Comparison --- */}
      <section id="modes" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-[#14101E] via-[#1C152B] to-[#14101E] border border-purple-500/20 rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <h2 className="text-xs font-semibold text-purple-400 uppercase tracking-widest">Dual Operation Modes</h2>
            <p className="text-3xl font-extrabold text-white">Choose how Blink protects your vision</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mode 1: Camera AI */}
            <div className="purple-glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <Camera className="w-6 h-6 text-[#C4B5FD]" />
                <h3 className="text-xl font-bold text-white">Camera Mode (AI Tracking)</h3>
              </div>
              <p className="text-sm text-purple-200/70 leading-relaxed">
                Ideal for maximum accuracy. Uses macOS Vision framework to detect natural blink frequency and warn you if you stare continuously at screens.
              </p>
              <ul className="space-y-2 text-xs text-purple-200/80 pt-2">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  <span>Real-time blink detection via Neural Engine</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                  <span>Adapts dynamically to your eye activity</span>
                </li>
              </ul>
            </div>

            {/* Mode 2: Scheduled Notch Reminder */}
            <div className="blue-glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <Bell className="w-6 h-6 text-[#A5B4FC]" />
                <h3 className="text-xl font-bold text-white">Reminder (No Camera) Mode</h3>
              </div>
              <p className="text-sm text-indigo-200/70 leading-relaxed">
                Perfect for maximum privacy peace of mind. No camera access required. Triggers gentle notch indicators on your custom interval schedule.
              </p>
              <ul className="space-y-2 text-xs text-indigo-200/80 pt-2">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6366F1]" />
                  <span>Zero camera permissions requested</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6366F1]" />
                  <span>Subtle macOS Notch & Menu Bar alerts</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- Privacy Guarantee Section --- */}
      <section id="privacy" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0D1F18] border border-[#10B981]/30 text-xs font-semibold text-[#10B981]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Privacy First Design</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Your eyes. Your Mac. <br />Zero data leaves your device.
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              We built Blink with zero data collection at its core. Video frames from Camera Mode live only in transient RAM while evaluating blinks, never stored on disk or sent over any network connection.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-[#10B981]/20 flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-[#10B981]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">No Cloud Servers</h4>
                  <p className="text-xs text-zinc-400">Works 100% offline without internet connection.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-[#10B981]/20 flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-[#10B981]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">No Video Recording</h4>
                  <p className="text-xs text-zinc-400">Individual frames are analyzed instantly and discarded.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-[#10B981]/20 flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-[#10B981]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">macOS Sandbox Protected</h4>
                  <p className="text-xs text-zinc-400">Operates strictly within Apple's secure sandbox environment.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#14101E] border border-purple-500/20 rounded-3xl p-8 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Lock className="w-5 h-5 text-[#7C3AED]" />
              <span>Privacy Architecture</span>
            </h3>

            <div className="space-y-4 text-xs font-mono">
              <div className="p-3 bg-[#0D0B12] rounded-xl border border-white/5 flex items-center justify-between">
                <span className="text-zinc-400">Webcam Feed</span>
                <span className="text-[#10B981]">→ In-Memory RAM Only</span>
              </div>
              <div className="p-3 bg-[#0D0B12] rounded-xl border border-white/5 flex items-center justify-between">
                <span className="text-zinc-400">Disk Storage</span>
                <span className="text-red-400">✕ 0 Bytes Written</span>
              </div>
              <div className="p-3 bg-[#0D0B12] rounded-xl border border-white/5 flex items-center justify-between">
                <span className="text-zinc-400">Network Telemetry</span>
                <span className="text-red-400">✕ 0 Requests Sent</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ Accordion Section --- */}
      <section id="faq" className="py-20 px-6 max-w-4xl mx-auto border-t border-white/5">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-xs font-semibold text-[#7C3AED] uppercase tracking-widest">Frequently Asked Questions</h2>
          <p className="text-3xl font-extrabold text-white">Everything you need to know</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#14101E] border border-white/5 hover:border-purple-500/30 rounded-2xl overflow-hidden transition-all"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                className="w-full p-5 text-left flex items-center justify-between focus:outline-none"
              >
                <span className="text-sm font-semibold text-white">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-purple-400 transition-transform duration-200 ${
                    activeFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {activeFaq === index && (
                <div className="px-5 pb-5 text-xs text-zinc-400 leading-relaxed border-t border-white/5 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* --- Download CTA Banner Section --- */}
      <section id="download" className="py-20 px-6 max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-[#1C152B] via-[#14101E] to-[#0D1F18] border border-purple-500/30 rounded-3xl p-10 md:p-16 text-center space-y-8 relative overflow-hidden shadow-2xl">
          <div className="inline-flex p-3 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/30 text-[#C4B5FD]">
            <EyeLogo className="w-10 h-10" />
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0D1F18] border border-[#10B981]/40 text-xs font-semibold text-[#10B981]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              <span>Official Mac App Store Release</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Start Protecting Your Eyes Today
            </h2>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
              Download <span className="text-white font-semibold">Blink - Eyes Care</span> on the Mac App Store. 100% free, zero ads, and total on-device privacy.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-9 py-4 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:from-[#8B5CF6] hover:to-[#7C3AED] transition-all shadow-xl shadow-purple-950/80 border border-purple-400/40 flex items-center justify-center space-x-3 purple-btn-glow group"
            >
              <AppleLogo className="w-7 h-7 fill-white group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="text-[11px] font-medium uppercase tracking-wider text-purple-200 leading-none">Download on the</div>
                <div className="text-lg font-bold text-white leading-tight">Mac App Store</div>
              </div>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-400 pt-2 font-mono">
            <span className="flex items-center space-x-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/5">
              <Check className="w-3.5 h-3.5 text-[#10B981]" />
              <span>macOS 26.3 (Tahoe) or later</span>
            </span>
            <span className="flex items-center space-x-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/5">
              <Check className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Universal (Apple Silicon & Intel)</span>
            </span>
            <span className="flex items-center space-x-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/5">
              <Check className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Apple Sandboxed & Verified</span>
            </span>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-12 px-6 max-w-7xl mx-auto border-t border-white/5 text-xs text-zinc-500">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <EyeLogo className="w-6 h-6" />
            <span className="font-bold text-white">Blink - Eyes Care</span>
            <span>— macOS Blink Monitor</span>
          </div>

          <div className="flex items-center space-x-6 text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#A78BFA] transition-colors flex items-center space-x-1 text-purple-300 font-medium"
            >
              <span>Mac App Store</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div>
            © {new Date().getFullYear()} Blink - Eyes Care. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
