import React, { useState } from 'react';
import { Settings, Sliders, Video, Wifi } from 'lucide-react';

interface SettingsPanelProps {
  confidenceThreshold: number;
  onConfidenceChange: (value: number) => void;
  isAutoMode: boolean;
  onToggleMode: () => void;
  videoSource: 'upload' | 'webcam' | 'rtsp';
  onVideoSourceChange: (source: 'upload' | 'webcam' | 'rtsp') => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  confidenceThreshold,
  onConfidenceChange,
  isAutoMode,
  onToggleMode,
  videoSource,
  onVideoSourceChange
}) => {
  const [rtspUrl, setRtspUrl] = useState('rtsp://camera1.example.com:554/stream');
  const [yoloModel, setYoloModel] = useState('YOLOv8n');
  const [detectionClasses, setDetectionClasses] = useState({
    car: true,
    bus: true,
    truck: true,
    motorcycle: true,
    bicycle: true,
    person: false
  });

  const handleClassToggle = (className: string) => {
    setDetectionClasses(prev => ({
      ...prev,
      [className]: !prev[className as keyof typeof prev]
    }));
  };

  return (
    <div className="bg-gray-900 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="w-5 h-5 text-gray-400" />
        <h2 className="text-lg font-semibold text-white">System Settings</h2>
      </div>

      <div className="space-y-6">
        {/* YOLO Configuration */}
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-4">
            <Sliders className="w-4 h-4 text-blue-400" />
            <h3 className="text-md font-semibold text-white">YOLO Configuration</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Confidence Threshold: {(confidenceThreshold * 100).toFixed(0)}%
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="0.3"
                  max="0.95"
                  step="0.05"
                  value={confidenceThreshold}
                  onChange={(e) => onConfidenceChange(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>30%</span>
                  <span>95%</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Model Version
              </label>
              <select
                value={yoloModel}
                onChange={(e) => setYoloModel(e.target.value)}
                className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              >
                <option value="YOLOv8n">YOLOv8 Nano (Fast)</option>
                <option value="YOLOv8s">YOLOv8 Small</option>
                <option value="YOLOv8m">YOLOv8 Medium</option>
                <option value="YOLOv8l">YOLOv8 Large (Accurate)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Detection Classes
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(detectionClasses).map(([className, enabled]) => (
                  <label key={className} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={() => handleClassToggle(className)}
                      className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-300 capitalize">{className}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Video Source Configuration */}
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-4">
            <Video className="w-4 h-4 text-green-400" />
            <h3 className="text-md font-semibold text-white">Video Input</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Input Source
              </label>
              <div className="space-y-2">
                {[
                  { value: 'upload', label: 'Upload Video File', icon: Video },
                  { value: 'webcam', label: 'Webcam', icon: Video },
                  { value: 'rtsp', label: 'RTSP Stream', icon: Wifi }
                ].map(({ value, label, icon: Icon }) => (
                  <label key={value} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="videoSource"
                      value={value}
                      checked={videoSource === value}
                      onChange={(e) => onVideoSourceChange(e.target.value as any)}
                      className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 focus:ring-blue-500"
                    />
                    <Icon className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-300">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            {videoSource === 'rtsp' && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  RTSP Stream URL
                </label>
                <input
                  type="text"
                  value={rtspUrl}
                  onChange={(e) => setRtspUrl(e.target.value)}
                  placeholder="rtsp://camera.example.com:554/stream"
                  className="w-full bg-gray-700 text-white px-3 py-2 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
            )}

            {videoSource === 'upload' && (
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center">
                <Video className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-400 mb-2">Drag and drop video file here</p>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white text-sm transition-colors">
                  Choose File
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Control Mode */}
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-4">
            <Settings className="w-4 h-4 text-yellow-400" />
            <h3 className="text-md font-semibold text-white">Control Mode</h3>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-300">Traffic Signal Control</p>
              <p className="text-xs text-gray-400">Toggle between automatic and manual control</p>
            </div>
            <button
              onClick={onToggleMode}
              className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none ${
                isAutoMode ? 'bg-green-600' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                  isAutoMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          <div className="mt-3 text-sm">
            <span className="text-gray-400">Current Mode: </span>
            <span className={`font-medium ${isAutoMode ? 'text-green-400' : 'text-yellow-400'}`}>
              {isAutoMode ? 'Automatic' : 'Manual'}
            </span>
          </div>
        </div>

        {/* System Status */}
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-4">
            <Wifi className="w-4 h-4 text-blue-400" />
            <h3 className="text-md font-semibold text-white">System Status</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">YOLO Model</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-white">Active</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Video Stream</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-white">Connected</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Signal Controller</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-white">Online</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Database</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-white">Connected</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3B82F6;
          cursor: pointer;
          border: 2px solid #1F2937;
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3B82F6;
          cursor: pointer;
          border: 2px solid #1F2937;
        }
      `}</style>
    </div>
  );
};

export default SettingsPanel;