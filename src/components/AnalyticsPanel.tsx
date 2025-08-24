import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart3, Download, TrendingUp, Clock } from 'lucide-react';
import { format, subHours } from 'date-fns';

interface TrafficLog {
  timestamp: string;
  northBound: number;
  southBound: number;
  eastBound: number;
  westBound: number;
  avgWaitTime: number;
  greenTimeAllocation: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
}

const AnalyticsPanel: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'hour' | 'day' | 'week'>('hour');
  const [trafficData, setTrafficData] = useState<TrafficLog[]>([]);
  const [greenTimeData, setGreenTimeData] = useState<any[]>([]);

  useEffect(() => {
    // Generate sample data based on selected period
    const generateData = () => {
      const now = new Date();
      const periods = selectedPeriod === 'hour' ? 12 : selectedPeriod === 'day' ? 24 : 168;
      const interval = selectedPeriod === 'hour' ? 5 : selectedPeriod === 'day' ? 60 : 1440;

      const data = Array.from({ length: periods }, (_, i) => {
        const timestamp = new Date(now.getTime() - (periods - 1 - i) * interval * 60000);
        const baseTraffic = 10 + Math.sin(i * 0.5) * 5;
        
        return {
          timestamp: format(timestamp, selectedPeriod === 'hour' ? 'HH:mm' : selectedPeriod === 'day' ? 'HH:mm' : 'MMM dd'),
          northBound: Math.floor(baseTraffic + Math.random() * 10),
          southBound: Math.floor(baseTraffic + Math.random() * 12),
          eastBound: Math.floor(baseTraffic * 0.8 + Math.random() * 8),
          westBound: Math.floor(baseTraffic * 1.2 + Math.random() * 15),
          avgWaitTime: Math.floor(30 + Math.random() * 40),
          greenTimeAllocation: {
            north: Math.floor(35 + Math.random() * 20),
            south: Math.floor(35 + Math.random() * 20),
            east: Math.floor(25 + Math.random() * 15),
            west: Math.floor(25 + Math.random() * 15),
          }
        };
      });

      setTrafficData(data);

      // Transform for green time allocation chart
      const greenData = data.slice(-8).map((item, i) => ({
        time: item.timestamp,
        North: item.greenTimeAllocation.north,
        South: item.greenTimeAllocation.south,
        East: item.greenTimeAllocation.east,
        West: item.greenTimeAllocation.west,
      }));

      setGreenTimeData(greenData);
    };

    generateData();
  }, [selectedPeriod]);

  const downloadCSV = () => {
    const csvHeaders = [
      'Timestamp',
      'North Bound',
      'South Bound', 
      'East Bound',
      'West Bound',
      'Avg Wait Time (s)',
      'North Green Time (s)',
      'South Green Time (s)',
      'East Green Time (s)',
      'West Green Time (s)'
    ];

    const csvData = trafficData.map(row => [
      row.timestamp,
      row.northBound,
      row.southBound,
      row.eastBound,
      row.westBound,
      row.avgWaitTime,
      row.greenTimeAllocation.north,
      row.greenTimeAllocation.south,
      row.greenTimeAllocation.east,
      row.greenTimeAllocation.west
    ]);

    const csvContent = [csvHeaders, ...csvData]
      .map(row => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `traffic-data-${format(new Date(), 'yyyy-MM-dd-HH-mm')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const totalVehicles = trafficData.reduce((sum, record) => 
    sum + record.northBound + record.southBound + record.eastBound + record.westBound, 0);

  const avgWaitTime = trafficData.length > 0 
    ? trafficData.reduce((sum, record) => sum + record.avgWaitTime, 0) / trafficData.length
    : 0;

  return (
    <div className="bg-gray-900 rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-purple-400" />
          <h2 className="text-lg font-semibold text-white">Analytics & History</h2>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as any)}
            className="bg-gray-800 text-white px-3 py-1 rounded border border-gray-700 focus:border-blue-500 focus:outline-none"
          >
            <option value="hour">Last Hour</option>
            <option value="day">Last 24 Hours</option>
            <option value="week">Last Week</option>
          </select>
          <button
            onClick={downloadCSV}
            className="flex items-center gap-2 px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-white transition-colors"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Vehicles</p>
              <p className="text-2xl font-bold text-white">{totalVehicles.toLocaleString()}</p>
              <p className="text-xs text-green-400 mt-1">+12% from last period</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Avg Wait Time</p>
              <p className="text-2xl font-bold text-white">{avgWaitTime.toFixed(0)}s</p>
              <p className="text-xs text-red-400 mt-1">-5% from last period</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Peak Hour</p>
              <p className="text-2xl font-bold text-white">17:00</p>
              <p className="text-xs text-blue-400 mt-1">Rush hour identified</p>
            </div>
            <BarChart3 className="w-8 h-8 text-purple-400" />
          </div>
        </div>
      </div>

      {/* Traffic Density vs Time Chart */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <h3 className="text-md font-semibold text-white mb-4">Traffic Density Over Time</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="timestamp" 
                stroke="#9CA3AF"
                fontSize={12}
                angle={-45}
                textAnchor="end"
                height={80}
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
              <Line type="monotone" dataKey="northBound" stroke="#3B82F6" strokeWidth={2} name="North" />
              <Line type="monotone" dataKey="southBound" stroke="#EF4444" strokeWidth={2} name="South" />
              <Line type="monotone" dataKey="eastBound" stroke="#10B981" strokeWidth={2} name="East" />
              <Line type="monotone" dataKey="westBound" stroke="#F59E0B" strokeWidth={2} name="West" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Green Time Allocation Chart */}
      <div className="bg-gray-800 rounded-lg p-4">
        <h3 className="text-md font-semibold text-white mb-4">Green Time Allocation Per Lane</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={greenTimeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '6px',
                  color: '#F9FAFB'
                }}
              />
              <Bar dataKey="North" fill="#3B82F6" />
              <Bar dataKey="South" fill="#EF4444" />
              <Bar dataKey="East" fill="#10B981" />
              <Bar dataKey="West" fill="#F59E0B" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPanel;