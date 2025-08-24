import React, { useState, useEffect } from 'react';
import { Camera, Play, Pause, Settings } from 'lucide-react';

interface Detection {
  id: string;
  type: 'car' | 'bus' | 'bike' | 'truck';
  confidence: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface VideoFeedPanelProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

const VideoFeedPanel: React.FC<VideoFeedPanelProps> = ({ isPlaying, onTogglePlay }) => {
  const [detections, setDetections] = useState<Detection[]>([]);
  const [fps, setFps] = useState(28);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      // Simulate YOLO detections
      const newDetections: Detection[] = Array.from({ length: Math.floor(Math.random() * 8) + 2 }, (_, i) => ({
        id: `detection-${i}`,
        type: ['car', 'bus', 'bike', 'truck'][Math.floor(Math.random() * 4)] as Detection['type'],
        confidence: 0.75 + Math.random() * 0.24,
        x: Math.random() * 70 + 10,
        y: Math.random() * 60 + 20,
        width: Math.random() * 15 + 8,
        height: Math.random() * 10 + 6,
      }));
      
      setDetections(newDetections);
      setFps(25 + Math.floor(Math.random() * 8));
    }, 200);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const getVehicleColor = (type: string) => {
    const colors = {
      car: '#3B82F6',
      bus: '#EF4444', 
      bike: '#10B981',
      truck: '#F59E0B'
    };
    return colors[type as keyof typeof colors] || '#6B7280';
  };

  return (
    <div className="bg-gray-900 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Camera className="w-5 h-5 text-blue-400" />
          <h2 className="text-lg font-semibold text-white">Live Video Feed</h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-300">FPS: {fps}</div>
          <button
            onClick={onTogglePlay}
            className="flex items-center gap-2 px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button className="p-1 hover:bg-gray-700 rounded">
            <Settings className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="relative bg-gray-800 rounded aspect-video overflow-hidden">
        {/* Simulated camera feed background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 opacity-50"></div>
        
        {/* Road simulation */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gray-600">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-4xl font-bold text-gray-500 opacity-20">INTERSECTION</div>
          </div>
          {/* Lane lines */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-yellow-400 opacity-60"></div>
        </div>

        {/* YOLO Detection Overlays */}
        {isPlaying && detections.map((detection) => (
          <div
            key={detection.id}
            className="absolute border-2 rounded animate-pulse"
            style={{
              left: `${detection.x}%`,
              top: `${detection.y}%`,
              width: `${detection.width}%`,
              height: `${detection.height}%`,
              borderColor: getVehicleColor(detection.type),
            }}
          >
            <div 
              className="absolute -top-6 left-0 px-1 py-0.5 text-xs font-medium text-white rounded text-nowrap"
              style={{ backgroundColor: getVehicleColor(detection.type) }}
            >
              {detection.type} {(detection.confidence * 100).toFixed(0)}%
            </div>
          </div>
        ))}

        {/* Status indicator */}
        <div className="absolute top-2 right-2 flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
          <span className="text-xs text-white bg-black bg-opacity-50 px-2 py-1 rounded">
            {isPlaying ? 'LIVE' : 'PAUSED'}
          </span>
        </div>
      </div>

      {/* Detection Legend */}
      <div className="mt-3 flex items-center gap-4 text-sm">
        {[
          { type: 'car', color: '#3B82F6', label: 'Cars' },
          { type: 'bus', color: '#EF4444', label: 'Buses' },
          { type: 'bike', color: '#10B981', label: 'Bikes' },
          { type: 'truck', color: '#F59E0B', label: 'Trucks' }
        ].map(({ type, color, label }) => (
          <div key={type} className="flex items-center gap-1">
            <div className="w-3 h-3 rounded border" style={{ backgroundColor: color }}></div>
            <span className="text-gray-300">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoFeedPanel;