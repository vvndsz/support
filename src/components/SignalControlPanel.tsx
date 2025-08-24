import React, { useState, useEffect } from 'react';
import { TrafficCone as TrafficLight, Clock, Settings, Power, Navigation } from 'lucide-react';

interface SignalState {
  id: string;
  direction: string;
  state: 'green' | 'yellow' | 'red';
  timeLeft: number;
  greenAllocated: number;
}

interface SignalControlPanelProps {
  isAutoMode: boolean;
  onToggleMode: () => void;
}

const SignalControlPanel: React.FC<SignalControlPanelProps> = ({ isAutoMode, onToggleMode }) => {
  const [signals, setSignals] = useState<SignalState[]>([
    { id: 'north', direction: 'North', state: 'green', timeLeft: 25, greenAllocated: 45 },
    { id: 'south', direction: 'South', state: 'green', timeLeft: 25, greenAllocated: 45 },
    { id: 'east', direction: 'East', state: 'red', timeLeft: 18, greenAllocated: 35 },
    { id: 'west', direction: 'West', state: 'red', timeLeft: 18, greenAllocated: 35 }
  ]);

  const [cyclePhase, setCyclePhase] = useState<'north-south' | 'east-west'>('north-south');

  useEffect(() => {
    if (!isAutoMode) return;

    const interval = setInterval(() => {
      setSignals(prev => prev.map(signal => {
        const newTimeLeft = Math.max(0, signal.timeLeft - 1);
        
        if (newTimeLeft === 0) {
          // Transition logic
          if (signal.state === 'green') {
            return { ...signal, state: 'yellow', timeLeft: 3 };
          } else if (signal.state === 'yellow') {
            return { ...signal, state: 'red', timeLeft: 30 };
          } else {
            // Red to green transition handled by phase change
            return signal;
          }
        }
        
        return { ...signal, timeLeft: newTimeLeft };
      }));

      // Handle phase transitions
      setCyclePhase(prev => {
        const allYellowOrRed = signals.every(s => s.state !== 'green');
        if (allYellowOrRed) {
          return prev === 'north-south' ? 'east-west' : 'north-south';
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isAutoMode, signals]);

  useEffect(() => {
    if (isAutoMode) {
      setSignals(prev => prev.map(signal => {
        if ((cyclePhase === 'north-south' && (signal.id === 'north' || signal.id === 'south')) ||
            (cyclePhase === 'east-west' && (signal.id === 'east' || signal.id === 'west'))) {
          if (signal.state === 'red') {
            return { ...signal, state: 'green', timeLeft: signal.greenAllocated };
          }
        }
        return signal;
      }));
    }
  }, [cyclePhase, isAutoMode]);

  const getSignalColor = (state: string) => {
    switch (state) {
      case 'green': return '#10B981';
      case 'yellow': return '#F59E0B';
      case 'red': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const handleManualSignalChange = (signalId: string, newState: 'green' | 'yellow' | 'red') => {
    if (isAutoMode) return;
    
    setSignals(prev => prev.map(signal => 
      signal.id === signalId 
        ? { ...signal, state: newState, timeLeft: newState === 'green' ? signal.greenAllocated : 30 }
        : signal
    ));
  };

  const TrafficLightComponent = ({ signal }: { signal: SignalState }) => (
    <div className="bg-gray-800 rounded-lg p-4 flex flex-col items-center">
      <div className="flex items-center gap-2 mb-4">
        <Navigation 
          className={`w-5 h-5 ${
            signal.id === 'north' ? 'rotate-0' : 
            signal.id === 'south' ? 'rotate-180' : 
            signal.id === 'east' ? 'rotate-90' : 
            'rotate-270'
          }`} 
          style={{ color: getSignalColor(signal.state) }}
        />
        <h3 className="text-lg font-semibold text-white">{signal.direction}</h3>
      </div>
      
      {/* Traffic Light Visual */}
      <div className="bg-gray-900 rounded-lg p-3 mb-4">
        <div className="flex flex-col gap-2">
          {/* Red Light */}
          <div 
            className={`w-8 h-8 rounded-full border-2 transition-all duration-300 ${
              signal.state === 'red' 
                ? 'bg-red-500 border-red-400 shadow-lg shadow-red-500/50' 
                : 'bg-gray-700 border-gray-600'
            }`}
          />
          {/* Yellow Light */}
          <div 
            className={`w-8 h-8 rounded-full border-2 transition-all duration-300 ${
              signal.state === 'yellow' 
                ? 'bg-yellow-500 border-yellow-400 shadow-lg shadow-yellow-500/50' 
                : 'bg-gray-700 border-gray-600'
            }`}
          />
          {/* Green Light */}
          <div 
            className={`w-8 h-8 rounded-full border-2 transition-all duration-300 ${
              signal.state === 'green' 
                ? 'bg-green-500 border-green-400 shadow-lg shadow-green-500/50' 
                : 'bg-gray-700 border-gray-600'
            }`}
          />
        </div>
      </div>

      {/* Signal Information */}
      <div className="w-full space-y-2 text-center">
        <div className="bg-gray-700 rounded px-3 py-2">
          <div className="text-xs text-gray-400">Current State</div>
          <div className="text-lg font-bold capitalize" style={{ color: getSignalColor(signal.state) }}>
            {signal.state}
          </div>
        </div>
        
        <div className="bg-gray-700 rounded px-3 py-2">
          <div className="text-xs text-gray-400">Time Remaining</div>
          <div className="text-xl font-bold text-white">{signal.timeLeft}s</div>
        </div>
        
        <div className="bg-gray-700 rounded px-3 py-2">
          <div className="text-xs text-gray-400">Green Duration</div>
          <div className="text-sm font-medium text-green-400">{signal.greenAllocated}s</div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-600 rounded-full h-2 mt-3">
          <div 
            className="h-2 rounded-full transition-all duration-1000"
            style={{ 
              width: `${(signal.timeLeft / (signal.state === 'green' ? signal.greenAllocated : 30)) * 100}%`,
              backgroundColor: getSignalColor(signal.state)
            }}
          />
        </div>
      </div>

      {/* Manual Controls */}
      {!isAutoMode && (
        <div className="w-full mt-4 pt-3 border-t border-gray-700">
          <div className="text-xs text-gray-400 mb-2 text-center">Manual Override</div>
          <div className="flex gap-1">
            {['red', 'yellow', 'green'].map((state) => (
              <button
                key={state}
                onClick={() => handleManualSignalChange(signal.id, state as any)}
                className={`flex-1 py-2 px-2 text-xs rounded transition-all duration-200 ${
                  signal.state === state
                    ? 'text-white shadow-lg'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                style={signal.state === state ? { backgroundColor: getSignalColor(state) } : {}}
              >
                {state.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-gray-900 rounded-lg p-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <TrafficLight className="w-5 h-5 text-red-400" />
          <h2 className="text-lg font-semibold text-white">Signal Control System</h2>
        </div>
        <div className="flex items-center gap-3">
          <div className={`px-3 py-1 rounded text-sm font-medium ${
            isAutoMode ? 'bg-green-600 text-white' : 'bg-yellow-600 text-white'
          }`}>
            {isAutoMode ? 'AUTO' : 'MANUAL'}
          </div>
          <button
            onClick={onToggleMode}
            className="flex items-center gap-2 px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-white transition-colors"
          >
            <Power className="w-4 h-4" />
            Toggle Mode
          </button>
        </div>
      </div>

      {/* Intersection Overview */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <h3 className="text-md font-semibold text-white mb-4 text-center">Intersection Overview</h3>
        <div className="relative w-full max-w-md mx-auto">
          {/* Intersection Visual */}
          <div className="relative bg-gray-700 rounded-lg p-8">
            {/* Roads */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-16 bg-gray-600 rounded"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-full bg-gray-600 rounded"></div>
            </div>
            
            {/* Direction Labels and Status */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getSignalColor(signals.find(s => s.id === 'north')?.state || 'red') }}
                />
                <span className="text-white text-sm font-medium">North</span>
              </div>
            </div>
            
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getSignalColor(signals.find(s => s.id === 'south')?.state || 'red') }}
                />
                <span className="text-white text-sm font-medium">South</span>
              </div>
            </div>
            
            <div className="absolute -left-8 top-1/2 transform -translate-y-1/2">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getSignalColor(signals.find(s => s.id === 'west')?.state || 'red') }}
                />
                <span className="text-white text-sm font-medium">West</span>
              </div>
            </div>
            
            <div className="absolute -right-8 top-1/2 transform -translate-y-1/2">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getSignalColor(signals.find(s => s.id === 'east')?.state || 'red') }}
                />
                <span className="text-white text-sm font-medium">East</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Individual Traffic Light Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {signals.map((signal) => (
          <TrafficLightComponent key={signal.id} signal={signal} />
        ))}
      </div>

      {/* Cycle Information */}
      <div className="bg-gray-800 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4 text-blue-400" />
          <h3 className="text-md font-semibold text-white">Cycle Information</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div className="text-center">
            <p className="text-sm text-gray-400 mb-1">Current Phase</p>
            <p className="text-lg font-semibold text-white capitalize">
              {cyclePhase.replace('-', ' & ')}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-400 mb-1">Cycle Length</p>
            <p className="text-lg font-semibold text-white">120s</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-400 mb-1">Efficiency</p>
            <p className="text-lg font-semibold text-green-400">87%</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-400 mb-1">Next Phase</p>
            <p className="text-lg font-semibold text-yellow-400">
              {cyclePhase === 'north-south' ? 'E & W' : 'N & S'}
            </p>
          </div>
        </div>

        {/* Phase Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Phase Progress</span>
            <span>{cyclePhase === 'north-south' ? 'N-S Active' : 'E-W Active'}</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div 
              className="bg-blue-500 h-3 rounded-full transition-all duration-1000 relative overflow-hidden"
              style={{ width: `${((120 - Math.max(...signals.map(s => s.timeLeft))) / 120) * 100}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Timing Schedule */}
        <div className="mt-4 pt-4 border-t border-gray-700">
          <h4 className="text-sm font-semibold text-white mb-3">Signal Timing Schedule</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400 mb-2">North-South Phase</div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-300">Green:</span>
                  <span className="text-green-400">45s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Yellow:</span>
                  <span className="text-yellow-400">3s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Red:</span>
                  <span className="text-red-400">72s</span>
                </div>
              </div>
            </div>
            <div>
              <div className="text-gray-400 mb-2">East-West Phase</div>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-300">Green:</span>
                  <span className="text-green-400">35s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Yellow:</span>
                  <span className="text-yellow-400">3s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Red:</span>
                  <span className="text-red-400">82s</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignalControlPanel;