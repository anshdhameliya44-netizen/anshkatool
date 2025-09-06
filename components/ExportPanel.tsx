
import React from 'react';
import { ProcessedClip } from '../types';
import { DownloadIcon, CheckCircle, Package, RefreshCw } from './icons';

interface ExportPanelProps {
  isProcessing: boolean;
  processingProgress: number;
  processedClips: ProcessedClip[];
  onReset: () => void;
}

const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export const ExportPanel: React.FC<ExportPanelProps> = ({
  isProcessing,
  processingProgress,
  processedClips,
  onReset
}) => {
  if (isProcessing) {
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center">
        <h2 className="text-xl font-bold mb-4">Processing Video...</h2>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
          <div
            className="bg-blue-600 h-4 rounded-full transition-all duration-500"
            style={{ width: `${processingProgress}%` }}
          />
        </div>
        <p className="mt-2 text-lg font-semibold">{processingProgress}%</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Please wait, this might take a moment.</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
      <div className="text-center mb-6">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
        <h2 className="text-2xl font-bold mt-4">Processing Complete!</h2>
        <p className="text-gray-600 dark:text-gray-300">Your clips are ready for download.</p>
      </div>

      <div className="space-y-3 mb-6">
        {processedClips.map((clip, index) => (
          <div key={index} className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
            <div>
                <p className="font-semibold">{clip.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{formatBytes(clip.size)}</p>
            </div>
            <a
              href={clip.url}
              download={clip.name}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              <DownloadIcon className="w-4 h-4" /> Download
            </a>
          </div>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 border-t border-gray-200 dark:border-gray-700 pt-6">
        <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors shadow-lg transform hover:scale-105">
          <Package className="w-5 h-5" /> Download All as ZIP
        </button>
        <button 
          onClick={onReset}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gray-600 text-white font-bold rounded-lg hover:bg-gray-700 transition-colors shadow-lg transform hover:scale-105">
          <RefreshCw className="w-5 h-5" /> Split Another Video
        </button>
      </div>
    </div>
  );
};
