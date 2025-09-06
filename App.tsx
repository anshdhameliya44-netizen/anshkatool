
import React, { useState, useRef, useCallback } from 'react';
import { FileUpload } from './components/FileUpload';
import { VideoPlayer } from './components/VideoPlayer';
import { CutRangesManager } from './components/CutRangesManager';
import { ExportPanel } from './components/ExportPanel';
import { Header } from './components/Header';
import { CutRange, ProcessedClip } from './types';

export default function App() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoDuration, setVideoDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [cutRanges, setCutRanges] = useState<CutRange[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingProgress, setProcessingProgress] = useState<number>(0);
  const [processedClips, setProcessedClips] = useState<ProcessedClip[]>([]);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFileChange = (file: File) => {
    if (videoUrl) {
      URL.revokeObjectURL(videoUrl);
    }
    setVideoFile(file);
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    resetState();
  };
  
  const resetState = () => {
    setCutRanges([]);
    setIsProcessing(false);
    setProcessedClips([]);
    setProcessingProgress(0);
    setCurrentTime(0);
  };

  const handleSplitVideo = useCallback(() => {
    if (cutRanges.length === 0) {
      alert("Please add at least one cut range.");
      return;
    }
    setIsProcessing(true);
    setProcessingProgress(0);
    setProcessedClips([]);

    // --- Backend Simulation ---
    // In a real application, you would upload the video file and cutRanges
    // to a server which would use FFmpeg for processing.
    // Here, we simulate the process with timeouts.
    const totalDuration = cutRanges.reduce((acc, range) => acc + (range.end - range.start), 0);
    let processedTime = 0;

    const interval = setInterval(() => {
        processedTime += totalDuration / 100; // Simulate progress
        const progress = Math.min(Math.round((processedTime / totalDuration) * 100), 100);
        setProcessingProgress(progress);
        if (progress >= 100) {
            clearInterval(interval);
            const clips: ProcessedClip[] = cutRanges.map((range, index) => ({
                name: `${videoFile?.name.split('.')[0]}_clip_${index + 1}.mp4`,
                url: '#', // Placeholder URL
                size: Math.round(((range.end - range.start) / videoDuration) * (videoFile?.size || 0)),
            }));
            setProcessedClips(clips);
            setIsProcessing(false);
        }
    }, 50); // Adjust timing for simulation speed
    // --- End Simulation ---
  }, [cutRanges, videoFile, videoDuration]);
  
  const handleReset = () => {
    if (videoUrl) {
      URL.revokeObjectURL(videoUrl);
    }
    setVideoFile(null);
    setVideoUrl(null);
    setVideoDuration(0);
    resetState();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {!videoFile ? (
          <FileUpload onFileChange={handleFileChange} />
        ) : (
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3">
                <VideoPlayer
                  src={videoUrl!}
                  videoRef={videoRef}
                  onTimeUpdate={setCurrentTime}
                  onLoadedMetadata={setVideoDuration}
                />
              </div>
              <div className="lg:col-span-2">
                <CutRangesManager
                  videoDuration={videoDuration}
                  currentTime={currentTime}
                  cutRanges={cutRanges}
                  setCutRanges={setCutRanges}
                  videoRef={videoRef}
                />
              </div>
            </div>

            {isProcessing || processedClips.length > 0 ? (
              <ExportPanel
                isProcessing={isProcessing}
                processingProgress={processingProgress}
                processedClips={processedClips}
                onReset={handleReset}
              />
            ) : (
              <div className="flex justify-center items-center gap-4 mt-4">
                <button
                  onClick={handleSplitVideo}
                  disabled={cutRanges.length === 0}
                  className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 shadow-lg transform hover:scale-105"
                >
                  Split Video
                </button>
                 <button
                  onClick={handleReset}
                  className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg transform hover:scale-105"
                >
                  Upload New Video
                </button>
              </div>
            )}
          </div>
        )}
         <footer className="text-center mt-12 text-gray-500 dark:text-gray-400 text-sm">
            <p><strong>Note:</strong> This is a frontend-only demonstration. Video processing is simulated.</p>
            <p>&copy; 2024 React Video Splitter. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
