import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sliders, Activity, PieChart, Scale, Circle, Info, HelpCircle, CheckCircle, RefreshCw } from 'lucide-react';
import useDocumentTitle from '../hooks/useDocumentTitle';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

export default function Simulation() {
  useDocumentTitle('Simulations');
  const [activeTab, setActiveTab] = useState('grapher');

  const tabs = [
    { id: 'grapher', name: 'Function Grapher', icon: Activity, desc: 'Visualize linear, quadratic, and trig curves' },
    { id: 'fraction', name: 'Fraction Visualizer', icon: PieChart, desc: 'Explore slices, ratios, and percentages' },
    { id: 'balance', name: 'Algebra Balance Scale', icon: Scale, desc: 'Solve equations by balancing weights' },
    { id: 'circle', name: 'Unit Circle Explorer', icon: Circle, desc: 'Unveil sine, cosine, and tangent in real-time' }
  ];

  return (
    <div className="py-12 min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 font-semibold text-xs tracking-wider uppercase mb-3">
            🧪 Math Sandbox
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-4">
            Interactive Math Simulations
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Interact with dynamic visual representations of math models. Adjust values, balance equations, and watch calculations update live.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`p-4 rounded-2xl text-left transition-all duration-300 border ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 border-blue-500 shadow-xl shadow-blue-500/5 dark:shadow-slate-950/50 scale-[1.02] ring-2 ring-blue-500/20'
                    : 'bg-slate-100 hover:bg-white dark:bg-slate-900/40 dark:hover:bg-slate-900 border-transparent hover:border-slate-300 dark:hover:border-slate-800'
                } group cursor-pointer`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                    isActive
                      ? 'bg-gradient-to-br from-blue-500 to-purple-500 text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-slate-300 dark:group-hover:bg-slate-700'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-sm sm:text-base">{tab.name}</h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{tab.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Simulator Render Container */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-100 dark:shadow-slate-950/30 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="p-6 md:p-8"
            >
              {activeTab === 'grapher' && <FunctionGrapher />}
              {activeTab === 'fraction' && <FractionVisualizer />}
              {activeTab === 'balance' && <BalanceScale />}
              {activeTab === 'circle' && <UnitCircleExplorer />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 1. FUNCTION GRAPHER
// ----------------------------------------------------
function FunctionGrapher() {
  const [funcType, setFuncType] = useState('linear');
  // Coefficients
  const [a, setA] = useState(1);  // quadratic a, linear m, trig amplitude
  const [b, setB] = useState(0);  // quadratic b, linear c, trig frequency
  const [c, setC] = useState(0);  // quadratic c

  // Reset parameters when function type changes
  useEffect(() => {
    if (funcType === 'linear') {
      setA(1); // slope (m)
      setB(0); // intercept (c)
    } else if (funcType === 'quadratic') {
      setA(0.5); // a
      setB(0);   // b
      setC(0);   // c
    } else if (funcType === 'trig') {
      setA(3); // amplitude
      setB(1); // frequency
    }
  }, [funcType]);

  // Width & height of graph SVG
  const width = 400;
  const height = 400;
  const scale = 20; // 20 pixels = 1 math unit
  const centerX = width / 2;
  const centerY = height / 2;

  // Grid Lines
  const gridLines = [];
  for (let val = -10; val <= 10; val++) {
    if (val === 0) continue;
    // vertical grids
    gridLines.push({ x1: centerX + val * scale, y1: 0, x2: centerX + val * scale, y2: height });
    // horizontal grids
    gridLines.push({ x1: 0, y1: centerY + val * scale, x2: width, y2: centerY + val * scale });
  }

  // Calculate y based on x (math coordinates)
  const calculateY = (x) => {
    if (funcType === 'linear') {
      return a * x + b;
    } else if (funcType === 'quadratic') {
      return a * x * x + b * x + c;
    } else if (funcType === 'trig') {
      return a * Math.sin(b * x);
    }
    return 0;
  };

  // Generate SVG Path
  let pathD = '';
  const step = 0.05;
  const minX = -10;
  const maxX = 10;
  let first = true;

  for (let x = minX; x <= maxX; x += step) {
    const y = calculateY(x);
    const screenX = centerX + x * scale;
    const screenY = centerY - y * scale;

    // Check if coordinates are within standard boundary limits
    if (screenX >= 0 && screenX <= width && screenY >= -50 && screenY <= height + 50) {
      if (first) {
        pathD += `M ${screenX} ${screenY}`;
        first = false;
      } else {
        pathD += ` L ${screenX} ${screenY}`;
      }
    }
  }

  // Text formula display
  const getFormula = () => {
    if (funcType === 'linear') {
      const slope = a === 0 ? '' : a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`;
      const intercept = b === 0 ? '' : b > 0 ? ` + ${b}` : ` - ${Math.abs(b)}`;
      if (slope === '' && intercept === '') return 'y = 0';
      return `y = ${slope}${intercept}`;
    } else if (funcType === 'quadratic') {
      const leading = a === 0 ? '' : a === 1 ? 'x²' : a === -1 ? '-x²' : `${a}x²`;
      const middle = b === 0 ? '' : b > 0 ? ` + ${b}x` : ` - ${Math.abs(b)}x`;
      const constant = c === 0 ? '' : c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`;
      return `y = ${leading || '0'}${middle}${constant}`;
    } else if (funcType === 'trig') {
      const amp = a === 0 ? '0' : a === 1 ? '' : a === -1 ? '-' : `${a}`;
      const freq = b === 1 ? 'x' : `${b}x`;
      return `y = ${amp} sin(${freq})`;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-7 flex flex-col items-center">
        {/* The Graph Canvas */}
        <div className="relative border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-2xl p-2 shadow-inner">
          <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] font-sans">
            {/* Grid Lines */}
            {gridLines.map((line, idx) => (
              <line
                key={idx}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                className="stroke-slate-100 dark:stroke-slate-900"
                strokeWidth="1"
              />
            ))}
            
            {/* Axes */}
            <line x1={0} y1={centerY} x2={width} y2={centerY} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
            <line x1={centerX} y1={0} x2={centerX} y2={height} className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
            
            {/* Axis Arrows */}
            <path d={`M ${width-5} ${centerY-4} L ${width} ${centerY} L ${width-5} ${centerY+4} Z`} className="fill-slate-400 dark:fill-slate-600" />
            <path d={`M ${centerX-4} 5 L ${centerX} 0 L ${centerX+4} 5 Z`} className="fill-slate-400 dark:fill-slate-600" />

            {/* Labels */}
            <text x={width - 15} y={centerY + 15} className="text-[10px] font-bold fill-slate-400 dark:fill-slate-500 font-mono">x</text>
            <text x={centerX + 10} y={15} className="text-[10px] font-bold fill-slate-400 dark:fill-slate-500 font-mono">y</text>
            
            {/* Origin */}
            <text x={centerX - 12} y={centerY + 14} className="text-[9px] fill-slate-400 dark:fill-slate-500 font-mono">0</text>
            
            {/* Math scale marks */}
            <line x1={centerX + 5*scale} y1={centerY-3} x2={centerX + 5*scale} y2={centerY+3} className="stroke-slate-400" />
            <text x={centerX + 5*scale - 5} y={centerY + 15} className="text-[8px] fill-slate-400 dark:fill-slate-500 font-mono">5</text>
            
            <line x1={centerX - 5*scale} y1={centerY-3} x2={centerX - 5*scale} y2={centerY+3} className="stroke-slate-400" />
            <text x={centerX - 5*scale - 8} y={centerY + 15} className="text-[8px] fill-slate-400 dark:fill-slate-500 font-mono">-5</text>

            <line x1={centerX - 3} y1={centerY - 5*scale} x2={centerX + 3} y2={centerY - 5*scale} className="stroke-slate-400" />
            <text x={centerX + 8} y={centerY - 5*scale + 3} className="text-[8px] fill-slate-400 dark:fill-slate-500 font-mono">5</text>

            <line x1={centerX - 3} y1={centerY + 5*scale} x2={centerX + 3} y2={centerY + 5*scale} className="stroke-slate-400" />
            <text x={centerX + 8} y={centerY + 5*scale + 3} className="text-[8px] fill-slate-400 dark:fill-slate-500 font-mono">-5</text>

            {/* Plotted Function Line */}
            <path
              d={pathD}
              fill="none"
              className="stroke-blue-500 dark:stroke-purple-400"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-6">
        {/* Function Type Toggle */}
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          {['linear', 'quadratic', 'trig'].map((type) => (
            <button
              key={type}
              onClick={() => setFuncType(type)}
              className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg capitalize transition-all duration-200 cursor-pointer ${
                funcType === type
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {type === 'trig' ? 'Sine Wave' : type}
            </button>
          ))}
        </div>

        {/* Live Equation Display */}
        <div className="p-4 bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/30 rounded-2xl text-center">
          <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Interactive Equation</span>
          <span className="text-xl sm:text-2xl font-black font-mono text-blue-600 dark:text-blue-400">
            {getFormula()}
          </span>
        </div>

        {/* Slider Controls */}
        <div className="space-y-4">
          {funcType === 'linear' && (
            <>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Slope (m): {a.toFixed(1)}</span>
                  <span className="text-slate-400">Rate of change</span>
                </div>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="0.2"
                  value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Y-intercept (c): {b}</span>
                  <span className="text-slate-400">Vertical offset</span>
                </div>
                <input
                  type="range"
                  min="-8"
                  max="8"
                  step="1"
                  value={b}
                  onChange={(e) => setB(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            </>
          )}

          {funcType === 'quadratic' && (
            <>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Curve Width/Dir (a): {a.toFixed(2)}</span>
                  <span className="text-slate-400">Positive values open up</span>
                </div>
                <input
                  type="range"
                  min="-2"
                  max="2"
                  step="0.1"
                  value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Horizontal Position (b): {b.toFixed(1)}</span>
                  <span className="text-slate-400">Shifts line right/left</span>
                </div>
                <input
                  type="range"
                  min="-4"
                  max="4"
                  step="0.2"
                  value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Y-intercept (c): {c}</span>
                  <span className="text-slate-400">Vertical shift</span>
                </div>
                <input
                  type="range"
                  min="-8"
                  max="8"
                  step="1"
                  value={c}
                  onChange={(e) => setC(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            </>
          )}

          {funcType === 'trig' && (
            <>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Amplitude (a): {a.toFixed(1)}</span>
                  <span className="text-slate-400">Height of peak</span>
                </div>
                <input
                  type="range"
                  min="-8"
                  max="8"
                  step="0.5"
                  value={a}
                  onChange={(e) => setA(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Frequency (b): {b.toFixed(2)}</span>
                  <span className="text-slate-400">Closeness of waves</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="3"
                  step="0.1"
                  value={b}
                  onChange={(e) => setB(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            </>
          )}
        </div>

        {/* Tip section */}
        <div className="flex gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800">
          <Info className="w-4.5 h-4.5 text-blue-500 flex-shrink-0 mt-0.5" />
          <span>
            {funcType === 'linear' && 'A linear function forms a straight line. The slope (m) represents steepness, while the intercept (c) marks where it cross the Y-axis.'}
            {funcType === 'quadratic' && 'A quadratic function forms a parabola. When coefficient (a) is positive, it bends upward like a smile; when negative, it points downward.'}
            {funcType === 'trig' && 'The sine wave is a repeating trigonometric curve. Amplitude sets the crest/trough heights, and frequency scales the number of waves.'}
          </span>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 2. FRACTION VISUALIZER
// ----------------------------------------------------
function FractionVisualizer() {
  const [denominator, setDenominator] = useState(8);
  const [numerator, setNumerator] = useState(3);
  const [modelType, setModelType] = useState('circle'); // 'circle' or 'bar'

  // Cap numerator if denominator changes
  useEffect(() => {
    if (numerator > denominator) {
      setNumerator(denominator);
    }
  }, [denominator, numerator]);

  // Compute GCD to simplify fractions
  const getGcd = (x, y) => {
    return y === 0 ? x : getGcd(y, x % y);
  };
  const gcd = getGcd(numerator, denominator);
  const simpNum = numerator / gcd;
  const simpDen = denominator / gcd;

  const percentage = ((numerator / denominator) * 100).toFixed(1);
  const decimal = (numerator / denominator).toFixed(3);

  // Generate Circle Wedge Paths
  const getWedges = () => {
    const wedges = [];
    const radius = 110;
    const cx = 150;
    const cy = 150;
    const angleStep = 360 / denominator;

    for (let i = 0; i < denominator; i++) {
      const startAngle = i * angleStep - 90; // Start at 12 o'clock
      const endAngle = (i + 1) * angleStep - 90;

      // Convert angles to radians
      const rad1 = (startAngle * Math.PI) / 180;
      const rad2 = (endAngle * Math.PI) / 180;

      const x1 = cx + radius * Math.cos(rad1);
      const y1 = cy + radius * Math.sin(rad1);
      const x2 = cx + radius * Math.cos(rad2);
      const y2 = cy + radius * Math.sin(rad2);

      // Large arc flag (1 if angle > 180, else 0)
      const largeArc = angleStep > 180 ? 1 : 0;

      const d = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
      const isFilled = i < numerator;

      wedges.push({ d, isFilled, index: i });
    }
    return wedges;
  };

  const toggleSection = (idx) => {
    if (idx + 1 === numerator) {
      setNumerator(idx); // Deselect
    } else {
      setNumerator(idx + 1); // Fill up to this segment
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-7 flex flex-col items-center">
        {/* Model Shape Window */}
        <div className="w-[320px] h-[320px] flex items-center justify-center border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-2xl p-4 shadow-inner">
          {modelType === 'circle' ? (
            <svg width="300" height="300" viewBox="0 0 300 300" className="w-[280px] h-[280px]">
              {/* Draw slices */}
              {getWedges().map((wedge, idx) => (
                <path
                  key={idx}
                  d={wedge.d}
                  onClick={() => toggleSection(wedge.index)}
                  className={`transition-all duration-300 stroke-white dark:stroke-slate-950 hover:stroke-blue-400 hover:opacity-90 cursor-pointer ${
                    wedge.isFilled
                      ? 'fill-purple-500 dark:fill-purple-600'
                      : 'fill-slate-100 dark:fill-slate-800'
                  }`}
                  strokeWidth="2"
                />
              ))}
              {/* Inner overlay for clean looks */}
              <circle cx="150" cy="150" r="110" fill="none" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="1" />
            </svg>
          ) : (
            // Bar visualizer
            <div className="w-full flex flex-col gap-2 px-4">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono text-center uppercase tracking-wide">Click blocks to fill</span>
              <div className="h-16 w-full flex border border-slate-300 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm">
                {Array.from({ length: denominator }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => toggleSection(idx)}
                    className={`flex-1 border-r border-white dark:border-slate-800 last:border-r-0 transition-all duration-200 cursor-pointer ${
                      idx < numerator
                        ? 'bg-blue-500 dark:bg-blue-600 hover:bg-blue-600'
                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                    aria-label={`Block ${idx + 1}`}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold font-mono mt-1">
                <span>0.0</span>
                <span>0.5</span>
                <span>1.0</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-6">
        {/* Model Selector */}
        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <button
            onClick={() => setModelType('circle')}
            className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
              modelType === 'circle' ? 'bg-white dark:bg-slate-700 text-purple-600 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Pie Circle Model
          </button>
          <button
            onClick={() => setModelType('bar')}
            className={`flex-1 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
              modelType === 'bar' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Rectangle Bar Model
          </button>
        </div>

        {/* Live Fraction Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl text-center">
            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-bold block mb-1">Fraction</span>
            <div className="flex flex-col items-center justify-center font-bold">
              <span className="text-xl text-slate-700 dark:text-slate-200">{numerator}</span>
              <div className="w-8 h-0.5 bg-slate-400 my-0.5" />
              <span className="text-xl text-slate-700 dark:text-slate-200">{denominator}</span>
            </div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl text-center flex flex-col justify-center">
            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-bold block mb-1">Simplified</span>
            <div className="flex flex-col items-center justify-center font-bold">
              <span className="text-xl text-purple-600 dark:text-purple-400">{simpNum}</span>
              <div className="w-8 h-0.5 bg-purple-400 my-0.5" />
              <span className="text-xl text-purple-600 dark:text-purple-400">{simpDen}</span>
            </div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl text-center">
            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-bold block mb-0.5">Decimal</span>
            <span className="text-2xl font-black font-mono text-slate-700 dark:text-slate-200">{decimal}</span>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl text-center">
            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-bold block mb-0.5">Percentage</span>
            <span className="text-2xl font-black font-mono text-blue-600 dark:text-blue-400">{percentage}%</span>
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Denominator (Total Slices): {denominator}</span>
              <span className="text-slate-400">Divides the unit</span>
            </div>
            <input
              type="range"
              min="2"
              max="24"
              step="1"
              value={denominator}
              onChange={(e) => setDenominator(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Numerator (Filled Slices): {numerator}</span>
              <span className="text-slate-400">Specifies portion</span>
            </div>
            <input
              type="range"
              min="0"
              max={denominator}
              step="1"
              value={numerator}
              onChange={(e) => setNumerator(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 3. ALGEBRA BALANCE SCALE
// ----------------------------------------------------
function BalanceScale() {
  const [xVal, setXVal] = useState(2);
  const targetX = 4;
  
  // Weight formula details: Equation is: 2X + 3 = 11. Solves when X = 4
  const leftWeight = 2 * xVal + 3;
  const rightWeight = 11;

  // Compute tilt angle based on difference: negative is tilted left, positive right
  const weightDiff = rightWeight - leftWeight;
  const maxTilt = 15; // Max degree tilt
  // Normalization
  let tiltAngle = (weightDiff / 10) * maxTilt;
  if (tiltAngle > maxTilt) tiltAngle = maxTilt;
  if (tiltAngle < -maxTilt) tiltAngle = -maxTilt;

  const isBalanced = xVal === targetX;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-7 flex flex-col items-center">
        {/* Balance scale drawing SVG */}
        <div className="relative border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-2xl p-2 shadow-inner">
          <svg width="340" height="340" viewBox="0 0 340 340" className="w-[300px] h-[300px] sm:w-[320px] sm:h-[320px]">
            {/* Background platform */}
            <rect x="20" y="300" width="300" height="20" rx="4" className="fill-slate-200 dark:fill-slate-800" />
            
            {/* Center stand (Fulcrum) */}
            <path d="M 170 300 L 155 180 L 185 180 Z" className="fill-slate-300 dark:fill-slate-700" />
            <circle cx="170" cy="180" r="8" className="fill-slate-500 dark:fill-slate-500" />

            {/* Rotatable Scale Elements */}
            <g style={{ transform: `rotate(${tiltAngle}deg)`, transformOrigin: '170px 180px', transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}>
              
              {/* Major Beam */}
              <line x1="60" y1="180" x2="280" y2="180" className="stroke-slate-600 dark:stroke-slate-500" strokeWidth="6" strokeLinecap="round" />
              
              {/* Left Pan Attachment */}
              <g style={{ transform: `rotate(${-tiltAngle}deg)`, transformOrigin: '60px 180px', transition: 'transform 0.4s' }}>
                {/* Hanger strings */}
                <line x1="60" y1="180" x2="30" y2="240" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
                <line x1="60" y1="180" x2="90" y2="240" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
                {/* Pan plate */}
                <path d="M 20 240 L 100 240 C 95 255, 25 255, 20 240 Z" className="fill-blue-500 dark:fill-blue-600" />
                
                {/* Render weights on Left Pan (2X + 3) */}
                {/* Two large boxes for X variable */}
                {Array.from({ length: 2 }).map((_, idx) => (
                  <rect
                    key={`x-box-${idx}`}
                    x={30 + idx * 25}
                    y="218"
                    width="20"
                    height="20"
                    rx="3"
                    className="fill-purple-600 stroke-purple-700"
                    strokeWidth="1"
                  />
                ))}
                <text x="36" y="233" className="text-[10px] font-bold fill-white font-mono">X</text>
                <text x="61" y="233" className="text-[10px] font-bold fill-white font-mono">X</text>

                {/* 3 small circles for constants */}
                {Array.from({ length: 3 }).map((_, idx) => (
                  <circle
                    key={`left-const-${idx}`}
                    cx={40 + idx * 16}
                    y="205"
                    r="5"
                    className="fill-yellow-500 stroke-yellow-600"
                    strokeWidth="1"
                    cy="210"
                  />
                ))}
              </g>

              {/* Right Pan Attachment */}
              <g style={{ transform: `rotate(${-tiltAngle}deg)`, transformOrigin: '280px 180px', transition: 'transform 0.4s' }}>
                {/* Hanger strings */}
                <line x1="280" y1="180" x2="250" y2="240" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
                <line x1="280" y1="180" x2="310" y2="240" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" />
                {/* Pan plate */}
                <path d="M 240 240 L 320 240 C 315 255, 245 255, 240 240 Z" className="fill-purple-500 dark:fill-purple-600" />
                
                {/* Render weights on Right Pan (11 constants) */}
                {Array.from({ length: 11 }).map((_, idx) => {
                  const row = Math.floor(idx / 4);
                  const col = idx % 4;
                  return (
                    <circle
                      key={`right-const-${idx}`}
                      cx={255 + col * 14}
                      cy={232 - row * 12}
                      r="4.5"
                      className="fill-yellow-500 stroke-yellow-600"
                      strokeWidth="1"
                    />
                  );
                })}
              </g>
            </g>

            {/* Scale balancing indicator */}
            <circle cx="170" cy="140" r="22" className="fill-slate-100 dark:fill-slate-800 stroke-slate-200 dark:stroke-slate-700" strokeWidth="2" />
            <line
              x1="170"
              y1="140"
              x2={170 + Math.sin((tiltAngle * Math.PI) / 180) * 16}
              y2={140 - Math.cos((tiltAngle * Math.PI) / 180) * 16}
              className="stroke-red-500"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Success overlay */}
          {isBalanced && (
            <div className="absolute inset-0 bg-emerald-500/10 backdrop-blur-[1px] flex items-center justify-center rounded-2xl pointer-events-none">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white dark:bg-slate-900 border border-emerald-500 px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
              >
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Equation Solved!</span>
              </motion.div>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-6">
        {/* Instruction details */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Algebra Equation Balancer</span>
          <h3 className="text-lg font-black">Solve for X:</h3>
          <div className="text-2xl font-mono font-black text-slate-800 dark:text-white flex items-center gap-2">
            <span>2X + 3</span>
            <span className="text-blue-500 font-bold">=</span>
            <span>11</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            The left pan holds <strong className="text-purple-500">2 X boxes</strong> and <strong className="text-yellow-600 dark:text-yellow-400">3 units</strong>. The right pan holds <strong className="text-yellow-600 dark:text-yellow-400">11 units</strong>. Drag the slider to set a value for X that perfectly levels the scale.
          </p>
        </div>

        {/* Dynamic calculation list */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl space-y-2.5 font-mono text-sm">
          <div className="flex justify-between">
            <span className="text-slate-400">Left Weight (2X + 3):</span>
            <span className="font-bold text-slate-700 dark:text-slate-200">
              2({xVal}) + 3 = <span className={leftWeight === rightWeight ? 'text-emerald-500' : 'text-slate-800 dark:text-slate-200'}>{leftWeight}</span>
            </span>
          </div>
          <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
            <span className="text-slate-400">Right Weight:</span>
            <span className="font-bold text-slate-700 dark:text-slate-200">{rightWeight}</span>
          </div>
          <div className="flex justify-between pt-1">
            <span className="text-slate-400">Status:</span>
            <span className={`font-bold flex items-center gap-1 ${isBalanced ? 'text-emerald-500' : 'text-red-500'}`}>
              {isBalanced ? (
                <>Balanced (X = {targetX})</>
              ) : leftWeight > rightWeight ? (
                <>Tilt Left (Too Heavy)</>
              ) : (
                <>Tilt Right (Too Light)</>
              )}
            </span>
          </div>
        </div>

        {/* X slider */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="flex items-center gap-1">Value of X: <strong className="text-blue-500 font-mono text-sm">{xVal}</strong></span>
            <span className="text-slate-400">Find the target value</span>
          </div>
          <input
            type="range"
            min="0"
            max="8"
            step="1"
            value={xVal}
            onChange={(e) => setXVal(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        {/* Reset button */}
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setXVal(0)}
          className="w-full justify-center flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Variable X
        </Button>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 4. UNIT CIRCLE EXPLORER
// ----------------------------------------------------
function UnitCircleExplorer() {
  const [angle, setAngle] = useState(45); // in degrees

  const rad = (angle * Math.PI) / 180;
  const sin = Math.sin(rad);
  const cos = Math.cos(rad);
  const tan = Math.tan(rad);

  const cx = 150;
  const cy = 150;
  const radius = 100;

  // Endpoint of the radius vector
  const vx = cx + cos * radius;
  const vy = cy - sin * radius; // subtract because SVG y goes down

  // Angle arc path
  const getArcD = () => {
    if (angle === 0) return '';
    const arcRad = 20; // Radius of arc indicator
    const endX = cx + arcRad * Math.cos(rad);
    const endY = cy - arcRad * Math.sin(rad);
    const largeArc = angle > 180 ? 1 : 0;
    return `M ${cx + arcRad} ${cy} A ${arcRad} ${arcRad} 0 ${largeArc} 0 ${endX} ${endY}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-7 flex flex-col items-center">
        {/* Unit Circle drawing */}
        <div className="relative border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 rounded-2xl p-2 shadow-inner">
          <svg width="300" height="300" viewBox="0 0 300 300" className="w-[280px] h-[280px]">
            {/* Axis Lines */}
            <line x1={10} y1={cy} x2={290} y2={cy} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1.5" />
            <line x1={cx} y1={10} x2={cx} y2={290} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1.5" />
            
            {/* Unit Circle itself */}
            <circle cx={cx} cy={cy} r={radius} fill="none" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
            
            {/* Angle Indicator Arc */}
            {angle > 0 && (
              <path d={getArcD()} fill="none" className="stroke-purple-500" strokeWidth="2" />
            )}

            {/* Triangle components:
                Cosine: along x axis (adjacent)
                Sine: vertical line (opposite)
                Radius: from center to outer point (hypotenuse)
            */}
            {/* Cosine line (Blue) */}
            <line x1={cx} y1={cy} x2={vx} y2={cy} className="stroke-blue-500" strokeWidth="3" />
            
            {/* Sine line (Purple) */}
            <line x1={vx} y1={cy} x2={vx} y2={vy} className="stroke-purple-500" strokeWidth="3" />
            
            {/* Radius line (Hypotenuse - Gold) */}
            <line x1={cx} y1={cy} x2={vx} y2={vy} className="stroke-amber-500" strokeWidth="3.5" />

            {/* Vector point */}
            <circle cx={vx} cy={vy} r={6} className="fill-slate-800 dark:fill-white stroke-amber-500" strokeWidth="2" />
            
            {/* Legend Labels on graphics */}
            {Math.abs(cos) > 0.15 && (
              <text x={cx + (cos * radius) / 2 - 10} y={cy + (sin >= 0 ? 14 : -6)} className="text-[9px] fill-blue-600 dark:fill-blue-400 font-bold font-mono">cos</text>
            )}
            {Math.abs(sin) > 0.15 && (
              <text x={vx + (cos >= 0 ? 6 : -22)} y={cy - (sin * radius) / 2 + 3} className="text-[9px] fill-purple-600 dark:fill-purple-400 font-bold font-mono">sin</text>
            )}

            {/* Coordinate Label */}
            <text x={vx - 20} y={vy - 12} className="text-[9px] font-bold fill-slate-500 font-mono bg-white">
              ({cos.toFixed(2)}, {sin.toFixed(2)})
            </text>
          </svg>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-6">
        {/* Angle controller */}
        <div>
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span>Angle θ (Degrees): <strong className="text-purple-600 font-mono text-sm">{angle}°</strong></span>
            <span className="text-slate-400 font-mono">{(rad / Math.PI).toFixed(2)}π rad</span>
          </div>
          <input
            type="range"
            min="0"
            max="360"
            step="1"
            value={angle}
            onChange={(e) => setAngle(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
          />
        </div>

        {/* Stat Panel */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl space-y-3 font-mono text-sm">
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-500" />
              <span>Radius (r):</span>
            </span>
            <span className="font-bold text-slate-800 dark:text-slate-200">1.00</span>
          </div>
          
          <div className="flex justify-between items-center border-t border-slate-200 dark:border-slate-800 pt-2">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-purple-500" />
              <span>Sine (sin θ):</span>
            </span>
            <span className="font-bold text-purple-600 dark:text-purple-400">{sin.toFixed(4)}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-500" />
              <span>Cosine (cos θ):</span>
            </span>
            <span className="font-bold text-blue-600 dark:text-blue-400">{cos.toFixed(4)}</span>
          </div>

          <div className="flex justify-between items-center border-t border-slate-200 dark:border-slate-800 pt-2">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-red-500" />
              <span>Tangent (tan θ):</span>
            </span>
            <span className="font-bold text-red-500">
              {Math.abs(cos) < 0.0001 ? 'Undefined' : tan.toFixed(4)}
            </span>
          </div>
        </div>

        {/* Concept description */}
        <div className="flex gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800">
          <HelpCircle className="w-4.5 h-4.5 text-purple-500 flex-shrink-0 mt-0.5" />
          <span>
            On the unit circle, the coordinates of the endpoint are <strong className="font-mono text-slate-700 dark:text-slate-300">(cos θ, sin θ)</strong>. The vertical segment represents sine (height), the horizontal segment cosine (base), and the hypotenuse is the radius of 1.
          </span>
        </div>
      </div>
    </div>
  );
}
