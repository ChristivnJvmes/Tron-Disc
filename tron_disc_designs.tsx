import React, { useState } from 'react';
import { Zap, Cpu, Radio, Battery } from 'lucide-react';

const TronDiscDesigns = () => {
  const [selectedDesign, setSelectedDesign] = useState(0);

  const designs = [
    {
      name: "Classic Ring",
      description: "Traditional boomerang shape with LED ring",
      svg: (
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <defs>
            <radialGradient id="glowClassic">
              <stop offset="0%" stopColor="#00d9ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0066ff" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Outer glow */}
          <circle cx="150" cy="150" r="140" fill="url(#glowClassic)" opacity="0.3" />
          {/* Main disc body */}
          <circle cx="150" cy="150" r="120" fill="#0a0a1a" stroke="#00d9ff" strokeWidth="3" />
          {/* Inner circle */}
          <circle cx="150" cy="150" r="100" fill="none" stroke="#00d9ff" strokeWidth="2" opacity="0.5" />
          {/* LED segments */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const x = 150 + 110 * Math.cos((angle * Math.PI) / 180);
            const y = 150 + 110 * Math.sin((angle * Math.PI) / 180);
            return (
              <circle key={i} cx={x} cy={y} r="8" fill="#00d9ff" opacity="0.9">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" begin={`${i * 0.25}s`} repeatCount="indefinite" />
              </circle>
            );
          })}
          {/* Center hub */}
          <circle cx="150" cy="150" r="30" fill="#00d9ff" opacity="0.2" />
          <circle cx="150" cy="150" r="20" fill="#0a0a1a" stroke="#00d9ff" strokeWidth="2" />
          {/* Aerodynamic channels */}
          <path d="M 150 70 Q 180 150 150 230" fill="none" stroke="#00d9ff" strokeWidth="1" opacity="0.3" />
          <path d="M 230 150 Q 150 180 70 150" fill="none" stroke="#00d9ff" strokeWidth="1" opacity="0.3" />
        </svg>
      ),
      specs: {
        diameter: "30cm",
        weight: "180g",
        leds: "24 WS2812B",
        battery: "500mAh LiPo",
        flight: "15-20m range"
      }
    },
    {
      name: "Tri-Blade",
      description: "Three-armed design for stable return flight",
      svg: (
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <defs>
            <radialGradient id="glowTri">
              <stop offset="0%" stopColor="#ff6600" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ff0066" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Outer glow */}
          <circle cx="150" cy="150" r="140" fill="url(#glowTri)" opacity="0.3" />
          {/* Three blades */}
          {[0, 120, 240].map((angle, i) => {
            const rotate = `rotate(${angle} 150 150)`;
            return (
              <g key={i} transform={rotate}>
                <path d="M 150 150 L 150 30 Q 170 40 180 60 L 150 150" fill="#0a0a1a" stroke="#ff6600" strokeWidth="3" />
                <path d="M 150 60 L 150 30" stroke="#ff6600" strokeWidth="4" opacity="0.8">
                  <animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
                </path>
                {/* LED strip along blade */}
                {[40, 60, 80, 100].map((dist, j) => (
                  <circle key={j} cx="150" cy={dist} r="5" fill="#ff6600">
                    <animate attributeName="r" values="4;6;4" dur="1s" begin={`${(i * 0.3) + (j * 0.1)}s`} repeatCount="indefinite" />
                  </circle>
                ))}
              </g>
            );
          })}
          {/* Center hub */}
          <circle cx="150" cy="150" r="35" fill="#ff6600" opacity="0.3" />
          <circle cx="150" cy="150" r="25" fill="#0a0a1a" stroke="#ff6600" strokeWidth="3" />
          <circle cx="150" cy="150" r="15" fill="#ff6600" opacity="0.6" />
        </svg>
      ),
      specs: {
        diameter: "28cm",
        weight: "160g",
        leds: "18 WS2812B",
        battery: "400mAh LiPo",
        flight: "20-25m range"
      }
    },
    {
      name: "Hex Grid",
      description: "Honeycomb pattern with distributed electronics",
      svg: (
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <defs>
            <radialGradient id="glowHex">
              <stop offset="0%" stopColor="#00ff88" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0088ff" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Outer glow */}
          <circle cx="150" cy="150" r="140" fill="url(#glowHex)" opacity="0.3" />
          {/* Main disc */}
          <circle cx="150" cy="150" r="115" fill="#0a0a1a" stroke="#00ff88" strokeWidth="3" />
          {/* Hexagonal grid */}
          {[0, 1, 2, 3, 4, 5].map((ring) => {
            const radius = 20 + ring * 15;
            return [0, 60, 120, 180, 240, 300].map((angle, i) => {
              const x = 150 + radius * Math.cos((angle * Math.PI) / 180);
              const y = 150 + radius * Math.sin((angle * Math.PI) / 180);
              return (
                <g key={`${ring}-${i}`}>
                  <circle cx={x} cy={y} r="8" fill="none" stroke="#00ff88" strokeWidth="1.5" opacity="0.6" />
                  <circle cx={x} cy={y} r="3" fill="#00ff88" opacity="0.8">
                    <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" begin={`${(ring * 0.2) + (i * 0.1)}s`} repeatCount="indefinite" />
                  </circle>
                </g>
              );
            });
          })}
          {/* Center processor */}
          <circle cx="150" cy="150" r="25" fill="#00ff88" opacity="0.2" />
          <circle cx="150" cy="150" r="18" fill="#0a0a1a" stroke="#00ff88" strokeWidth="2" />
          {/* Circuit traces */}
          <line x1="150" y1="150" x2="150" y2="35" stroke="#00ff88" strokeWidth="1" opacity="0.4" />
          <line x1="150" y1="150" x2="240" y2="90" stroke="#00ff88" strokeWidth="1" opacity="0.4" />
          <line x1="150" y1="150" x2="240" y2="210" stroke="#00ff88" strokeWidth="1" opacity="0.4" />
          <line x1="150" y1="150" x2="150" y2="265" stroke="#00ff88" strokeWidth="1" opacity="0.4" />
          <line x1="150" y1="150" x2="60" y2="210" stroke="#00ff88" strokeWidth="1" opacity="0.4" />
          <line x1="150" y1="150" x2="60" y2="90" stroke="#00ff88" strokeWidth="1" opacity="0.4" />
        </svg>
      ),
      specs: {
        diameter: "26cm",
        weight: "170g",
        leds: "30 WS2812B",
        battery: "600mAh LiPo",
        flight: "18-22m range"
      }
    },
    {
      name: "Spiral Edge",
      description: "Curved airfoil with spiral LED pattern",
      svg: (
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <defs>
            <radialGradient id="glowSpiral">
              <stop offset="0%" stopColor="#ff00ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#8800ff" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Outer glow */}
          <circle cx="150" cy="150" r="140" fill="url(#glowSpiral)" opacity="0.3" />
          {/* Main disc with curved edge */}
          <circle cx="150" cy="150" r="120" fill="#0a0a1a" stroke="#ff00ff" strokeWidth="3" />
          {/* Spiral pattern */}
          <path d="M 150 150 Q 150 50 220 100 Q 260 150 220 200 Q 150 250 80 200 Q 40 150 80 100 Q 150 50 150 150" 
                fill="none" stroke="#ff00ff" strokeWidth="2" opacity="0.6" />
          {/* Animated spiral LEDs */}
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 10 * Math.PI) / 180;
            const spiralRadius = 40 + (i * 2);
            const x = 150 + spiralRadius * Math.cos(angle);
            const y = 150 + spiralRadius * Math.sin(angle);
            return (
              <circle key={i} cx={x} cy={y} r="4" fill="#ff00ff">
                <animate attributeName="opacity" values="0.2;1;0.2" dur="4s" begin={`${i * 0.1}s`} repeatCount="indefinite" />
              </circle>
            );
          })}
          {/* Center core */}
          <circle cx="150" cy="150" r="30" fill="#ff00ff" opacity="0.3" />
          <circle cx="150" cy="150" r="20" fill="#0a0a1a" stroke="#ff00ff" strokeWidth="2" />
          {/* Aerodynamic curve indicators */}
          <path d="M 90 90 Q 120 100 140 120" stroke="#ff00ff" strokeWidth="1.5" opacity="0.5" />
          <path d="M 210 90 Q 180 100 160 120" stroke="#ff00ff" strokeWidth="1.5" opacity="0.5" />
          <path d="M 90 210 Q 120 200 140 180" stroke="#ff00ff" strokeWidth="1.5" opacity="0.5" />
          <path d="M 210 210 Q 180 200 160 180" stroke="#ff00ff" strokeWidth="1.5" opacity="0.5" />
        </svg>
      ),
      specs: {
        diameter: "32cm",
        weight: "190g",
        leds: "36 WS2812B",
        battery: "550mAh LiPo",
        flight: "22-28m range"
      }
    }
  ];

  const components = [
    { icon: Cpu, name: "ESP32", description: "Main controller with Bluetooth" },
    { icon: Zap, name: "MPU6050", description: "6-axis motion sensor" },
    { icon: Radio, name: "WS2812B LEDs", description: "Addressable RGB strips" },
    { icon: Battery, name: "LiPo Battery", description: "400-600mAh 3.7V" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-cyan-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            Tron Identity Disc Designs
          </h1>
          <p className="text-cyan-300 text-lg">Smart Boomerang Concepts with Active Electronics</p>
        </div>

        {/* Design Selector */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {designs.map((design, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedDesign(idx)}
              className={`p-6 rounded-lg border-2 transition-all ${
                selectedDesign === idx
                  ? 'border-cyan-400 bg-cyan-950/30 shadow-lg shadow-cyan-500/20'
                  : 'border-cyan-800/30 bg-slate-900/30 hover:border-cyan-600'
              }`}
            >
              <div className="aspect-square mb-3">
                {design.svg}
              </div>
              <h3 className="text-xl font-bold text-cyan-300 mb-1">{design.name}</h3>
              <p className="text-sm text-cyan-500">{design.description}</p>
            </button>
          ))}
        </div>

        {/* Selected Design Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Large Preview */}
          <div className="bg-slate-900/50 rounded-xl p-8 border border-cyan-800/30">
            <h2 className="text-3xl font-bold text-cyan-300 mb-6">{designs[selectedDesign].name}</h2>
            <div className="aspect-square mb-6 bg-slate-950/50 rounded-lg p-8">
              {designs[selectedDesign].svg}
            </div>
            <p className="text-cyan-400 text-lg">{designs[selectedDesign].description}</p>
          </div>

          {/* Specifications */}
          <div className="space-y-6">
            <div className="bg-slate-900/50 rounded-xl p-8 border border-cyan-800/30">
              <h3 className="text-2xl font-bold text-cyan-300 mb-6 flex items-center">
                <Zap className="mr-2" /> Specifications
              </h3>
              <div className="space-y-4">
                {Object.entries(designs[selectedDesign].specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center py-3 border-b border-cyan-800/20">
                    <span className="text-cyan-400 capitalize font-medium">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-cyan-200 font-mono">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Components */}
            <div className="bg-slate-900/50 rounded-xl p-8 border border-cyan-800/30">
              <h3 className="text-2xl font-bold text-cyan-300 mb-6">Core Components</h3>
              <div className="space-y-4">
                {components.map((comp, idx) => (
                  <div key={idx} className="flex items-start space-x-4 p-3 rounded-lg bg-slate-950/30">
                    <comp.icon className="text-cyan-400 mt-1 flex-shrink-0" size={24} />
                    <div>
                      <h4 className="text-cyan-300 font-semibold">{comp.name}</h4>
                      <p className="text-cyan-500 text-sm">{comp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Build Notes */}
        <div className="bg-gradient-to-br from-slate-900/70 to-blue-900/30 rounded-xl p-8 border border-cyan-700/40">
          <h3 className="text-2xl font-bold text-cyan-300 mb-4">Construction Notes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-cyan-100">
            <div>
              <h4 className="font-semibold text-cyan-300 mb-2">Materials:</h4>
              <ul className="space-y-2 text-sm">
                <li>• 3D print in PLA or PETG (split into top/bottom halves)</li>
                <li>• Use 1.5-2mm wall thickness for structural integrity</li>
                <li>• Add weight to leading edge for proper aerodynamics</li>
                <li>• Seal electronics compartment with silicone gasket</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-cyan-300 mb-2">Electronics:</h4>
              <ul className="space-y-2 text-sm">
                <li>• Mount battery in center for balanced weight</li>
                <li>• Run LED strips along outer rim channels</li>
                <li>• Use hot glue to secure wiring during flight</li>
                <li>• Add charging port accessible from edge</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TronDiscDesigns;