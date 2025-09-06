
import React, { useState, useEffect } from 'react';
import { CutRange } from '../types';
import { formatTime, parseTime } from '../utils/time';
import { PlusIcon, TrashIcon, ChevronsLeft, ChevronsRight } from './icons';

interface CutRangesManagerProps {
  videoDuration: number;
  currentTime: number;
  cutRanges: CutRange[];
  setCutRanges: React.Dispatch<React.SetStateAction<CutRange[]>>;
  videoRef: React.RefObject<HTMLVideoElement>;
}

export const CutRangesManager: React.FC<CutRangesManagerProps> = ({
  videoDuration,
  currentTime,
  cutRanges,
  setCutRanges,
  videoRef
}) => {
  const [startTime, setStartTime] = useState('00:00:00');
  const [endTime, setEndTime] = useState('00:00:00');

  useEffect(() => {
    setEndTime(formatTime(videoDuration));
  }, [videoDuration]);

  const addCutRange = () => {
    const startSeconds = parseTime(startTime);
    const endSeconds = parseTime(endTime);

    if (isNaN(startSeconds) || isNaN(endSeconds)) {
      alert('Invalid time format. Please use HH:MM:SS.');
      return;
    }
    if (startSeconds >= endSeconds) {
      alert('Start time must be before end time.');
      return;
    }
    if (endSeconds > videoDuration) {
      alert('End time cannot exceed video duration.');
      return;
    }
    setCutRanges([...cutRanges, { id: Date.now(), start: startSeconds, end: endSeconds }]);
  };

  const removeCutRange = (id: number) => {
    setCutRanges(cutRanges.filter(range => range.id !== id));
  };

  const seekTo = (time: number) => {
    if (videoRef.current) {
        videoRef.current.currentTime = time;
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4">Splitting Controls</h2>

      <div className="flex-grow overflow-y-auto pr-2">
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-300">Current Time: <span className="font-mono text-blue-500 dark:text-blue-400">{formatTime(currentTime)}</span></p>

          <div className="grid grid-cols-2 gap-4 items-end">
            <div>
              <label htmlFor="start-time" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Start Time</label>
              <input type="text" id="start-time" value={startTime} onChange={e => setStartTime(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm font-mono" />
            </div>
            <button onClick={() => setStartTime(formatTime(currentTime))} className="px-4 py-2 text-sm bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">Set Current</button>
            
            <div>
              <label htmlFor="end-time" className="block text-sm font-medium text-gray-700 dark:text-gray-300">End Time</label>
              <input type="text" id="end-time" value={endTime} onChange={e => setEndTime(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm font-mono" />
            </div>
            <button onClick={() => setEndTime(formatTime(currentTime))} className="px-4 py-2 text-sm bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">Set Current</button>
          </div>

          <button onClick={addCutRange} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow">
            <PlusIcon className="w-5 h-5" /> Add Cut Range
          </button>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Clips to Create ({cutRanges.length})</h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {cutRanges.length === 0 && <p className="text-center text-sm text-gray-500 dark:text-gray-400 py-4">No cut ranges added yet.</p>}
            {cutRanges.map((range, index) => (
              <div key={range.id} className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                <span className="font-mono text-sm">Clip {index + 1}: <span className="text-blue-500 dark:text-blue-400">{formatTime(range.start)}</span> to <span className="text-blue-500 dark:text-blue-400">{formatTime(range.end)}</span></span>
                <div className="flex items-center gap-2">
                   <button onClick={() => seekTo(range.start)} className="p-1 text-gray-500 hover:text-green-500"><ChevronsLeft className="w-4 h-4" /></button>
                   <button onClick={() => seekTo(range.end)} className="p-1 text-gray-500 hover:text-green-500"><ChevronsRight className="w-4 h-4" /></button>
                   <button onClick={() => removeCutRange(range.id)} className="p-1 text-gray-500 hover:text-red-500"><TrashIcon className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
