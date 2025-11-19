'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Video, Sparkles, Wand2, Download, Play, FileVideo, Image, Music, Type, Zap } from 'lucide-react'

interface VideoProject {
  id: string
  title: string
  status: 'processing' | 'completed' | 'failed'
  progress: number
  thumbnail?: string
}

export default function Home() {
  const [videoTopic, setVideoTopic] = useState('')
  const [videoStyle, setVideoStyle] = useState('professional')
  const [duration, setDuration] = useState('30')
  const [isGenerating, setIsGenerating] = useState(false)
  const [projects, setProjects] = useState<VideoProject[]>([])

  const videoStyles = [
    { id: 'professional', name: 'Professional', icon: '💼' },
    { id: 'creative', name: 'Creative', icon: '🎨' },
    { id: 'educational', name: 'Educational', icon: '📚' },
    { id: 'social', name: 'Social Media', icon: '📱' },
  ]

  const handleGenerate = async () => {
    if (!videoTopic.trim()) return

    setIsGenerating(true)

    const newProject: VideoProject = {
      id: Date.now().toString(),
      title: videoTopic,
      status: 'processing',
      progress: 0,
    }

    setProjects(prev => [newProject, ...prev])

    // Simulate video generation progress
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 15
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        setProjects(prev =>
          prev.map(p =>
            p.id === newProject.id
              ? { ...p, status: 'completed', progress: 100 }
              : p
          )
        )
        setIsGenerating(false)
      } else {
        setProjects(prev =>
          prev.map(p =>
            p.id === newProject.id
              ? { ...p, progress: Math.floor(progress) }
              : p
          )
        )
      }
    }, 800)

    setVideoTopic('')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-lg bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-xl">
                <Video className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">AI Video Maker</h1>
                <p className="text-sm text-purple-200">Aasani se videos banaye</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-yellow-300">
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-medium">AI Powered</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Apna Video Banaye
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Sirf Kuch Seconds Mein
            </span>
          </h2>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            AI ki madad se professional quality videos banaye bina kisi technical knowledge ke
          </p>
        </motion.div>

        {/* Video Generator Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-12 border border-white/20 shadow-2xl"
        >
          <div className="space-y-6">
            {/* Topic Input */}
            <div>
              <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-purple-300" />
                Aap kis topic par video banana chahte hain?
              </label>
              <input
                type="text"
                value={videoTopic}
                onChange={(e) => setVideoTopic(e.target.value)}
                placeholder="Example: 'Healthy breakfast recipes', 'Digital marketing tips', etc."
                className="w-full px-6 py-4 bg-white/10 border-2 border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 transition-all"
                onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
              />
            </div>

            {/* Video Style Selection */}
            <div>
              <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                <Type className="w-5 h-5 text-purple-300" />
                Video ka style chuniye:
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {videoStyles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setVideoStyle(style.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      videoStyle === style.id
                        ? 'bg-purple-500 border-purple-400 shadow-lg scale-105'
                        : 'bg-white/5 border-white/20 hover:border-purple-400/50'
                    }`}
                  >
                    <div className="text-3xl mb-2">{style.icon}</div>
                    <div className="text-white font-medium text-sm">{style.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Duration Selection */}
            <div>
              <label className="block text-white font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-300" />
                Video ki length: {duration} seconds
              </label>
              <input
                type="range"
                min="15"
                max="120"
                step="15"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full h-3 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
              <div className="flex justify-between text-sm text-purple-300 mt-2">
                <span>15s</span>
                <span>60s</span>
                <span>120s</span>
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !videoTopic.trim()}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-bold py-5 px-8 rounded-xl transition-all transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-2xl"
            >
              {isGenerating ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Sparkles className="w-6 h-6" />
                  </motion.div>
                  Video ban raha hai...
                </>
              ) : (
                <>
                  <Video className="w-6 h-6" />
                  Video Banaye
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
          >
            <FileVideo className="w-12 h-12 text-purple-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Auto Video Editing</h3>
            <p className="text-purple-200">AI khud se scenes edit karta hai aur best cuts lagata hai</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
          >
            <Music className="w-12 h-12 text-pink-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Background Music</h3>
            <p className="text-purple-200">Automatically perfect background music add hota hai</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
          >
            <Image className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">HD Graphics</h3>
            <p className="text-purple-200">Professional quality graphics aur effects</p>
          </motion.div>
        </div>

        {/* Projects List */}
        {projects.length > 0 && (
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <FileVideo className="w-6 h-6 text-purple-300" />
              Aapke Videos
            </h3>
            <div className="space-y-4">
              <AnimatePresence>
                {projects.map((project) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-white/5 rounded-xl p-6 border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="text-white font-semibold text-lg mb-1">{project.title}</h4>
                        <p className="text-purple-300 text-sm">
                          {project.status === 'processing' && `Processing... ${project.progress}%`}
                          {project.status === 'completed' && 'Ready to download!'}
                          {project.status === 'failed' && 'Failed to generate'}
                        </p>
                      </div>
                      {project.status === 'completed' && (
                        <div className="flex gap-2">
                          <button className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-lg transition-all">
                            <Play className="w-5 h-5" />
                          </button>
                          <button className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-lg transition-all">
                            <Download className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </div>
                    {project.status === 'processing' && (
                      <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${project.progress}%` }}
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
