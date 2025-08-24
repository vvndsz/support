import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Clock, TrendingUp } from 'lucide-react';

interface LaneStats {
  id: string;
  name: string;
  cars: number;
  buses: number;
  bikes: number;
  trucks: number;
  avgWaitTime: number;
}

const TrafficStatsPanel: React.FC = () => {
  const [laneStats, setLaneStats] = useState<LaneStats[]>([
    { id: 'north', name: 'North Lane', cars: 8, buses: 1, bikes: 3, trucks: 0, avgWaitTime: 45 },
    { id: 'south', name: 'South Lane', cars: 12, buses: 2, bikes: 1, trucks: 1, avgWaitTime: 62 },
    { id: 'east', name: 'East Lane', cars: 6, buses: 0, bikes: 4, trucks: 0, avgWaitTime: 28 },
    { id: 'west', name: 'West Lane', cars: 15, buses: 1, bikes: 2, trucks: 2, avgWaitTime: 78 }
  ]);

  const [densityData, setDensityData] = useState<Array<{time: string, density: number}>>([]);

  useEffect(() => {
    // Initialize density data
    const now = new Date();
    const initialData = Array.from({ length: 30 }, (_, i) => ({
      time: new Date(now.getTime() - (29 - i) * 10000).toLocaleTimeString(),
      density: Math.floor(Math.random() * 40) + 20
    }));
    setDensityData(initialData);

    const interval = setInterval(() => {
      // Update lane stats randomly
      setLaneStats(prev => prev.map(lane => ({
        ...lane,
        cars: Math.max(0, lane.cars + Math.floor(Math.random() * 6) - 2),
        buses: Math.max(0, lane.buses + Math.floor(Math.random() * 3) - 1),
        bikes: Math.max(0, lane.bikes + Math.floor(Math.random() * 4) - 1),
        trucks: Math.max(0, lane.trucks + Math.floor(Math.random() * 3) - 1),
        avgWaitTime: Math.max(10, lane.avgWaitTime + Math.floor(Math.random() * 20) - 10)
      })));

      // Update density chart
      setDensityData(prev => {
        const newData = [...prev.slice(1)];
        const totalVehicles = laneStats.reduce((sum, lane) => 
          sum + lane.cars + lane.buses + lane.bikes + lane.trucks, 0);
        newData.push({
          time: new Date().toLocaleTimeString(),
          density: totalVehicles
        });
        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [laneStats.length]);

  const totalVehicles = laneStats.reduce((sum, lane) => 
    sum + lane.cars + lane.buses + lane.bikes + lane.trucks, 0);
  
  const avgWaitTime = laneStats.reduce((sum, lane) => 
    sum + lane.avgWaitTime, 0) / laneStats.length;

  return (
    <div className="bg-gray-900 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-green-400" />
        <h2 className="text-lg font-semibold text-white">Traffic Statistics</h2>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-800 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Vehicles</p>
              <p className="text-2xl font-bold text-white">{totalVehicles}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Avg Wait Time</p>
              <p className="text-2xl font-bold text-white">{avgWaitTime.toFixed(0)}s</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Peak Density</p>
              <p className="text-2xl font-bold text-white">{Math.max(...densityData.map(d => d.density))}</p>
            </div>
            <Activity className="w-8 h-8 text-red-400" />
          </div>
        </div>
      </div>

      {/* Lane Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {laneStats.map((lane) => (
          <div key={lane.id} className="bg-gray-800 rounded-lg p-4">
            <h3 className="text-md font-semibold text-white mb-3">{lane.name}</h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Cars:</span>
                <span className="text-blue-400 font-medium">{lane.cars}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Buses:</span>
                <span className="text-red-400 font-medium">{lane.buses}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Bikes:</span>
                <span className="text-green-400 font-medium">{lane.bikes}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Trucks:</span>
                <span className="text-yellow-400 font-medium">{lane.trucks}</span>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Avg Wait:</span>
                <span className="text-white font-medium">{lane.avgWaitTime}s</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Traffic Density Chart */}
      <div className="bg-gray-800 rounded-lg p-4">
        <h3 className="text-md font-semibold text-white mb-3">Traffic Density (Last 5 Minutes)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={densityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="time" 
                stroke="#9CA3AF"
                fontSize={12}
                tickFormatter={(value) => value.slice(0, 5)}
              />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '6px',
                  color: '#F9FAFB'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="density" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ fill: '#3B82F6', r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default TrafficStatsPanel;