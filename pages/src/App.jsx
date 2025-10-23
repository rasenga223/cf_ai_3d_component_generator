import React, { useState, useRef, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Text } from '@react-three/drei'
import { ComponentGenerator } from './components/component-generator'
import { Scene3D } from './components/scene-3d'
import { ComponentHistory } from './components/component-history'
import { ExampleComponents } from './components/example-components'
import { LoadingSpinner } from './components/loading-spinner'
import { ErrorBoundary } from './components/error-boundary'
import './App.css'

function App() {
  const [generatedComponents, setGeneratedComponents] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState(null)
  const canvasRef = useRef()

  const handleComponentGenerated = useCallback((component) => {
    setGeneratedComponents(prev => [component, ...prev])
    setError(null)
  }, [])

  const handleGenerationError = useCallback((err) => {
    setError(err.message || 'Failed to generate component')
  }, [])

  const handleClearScene = useCallback(() => {
    setGeneratedComponents([])
    setError(null)
  }, [])

  const handleUseExample = useCallback((example) => {
    const formData = {
      description: example.description,
      componentType: example.componentType,
      complexity: example.complexity,
      style: example.style
    }
    
    handleComponentGenerated({
      code: `import * as THREE from 'three';\n\nfunction GeneratedComponent() {\n  return (\n    <mesh>\n      <boxGeometry args={[1, 1, 1]} />\n      <meshStandardMaterial color="#3b82f6" />\n    </mesh>\n  );\n}`,
      metadata: {
        componentType: example.componentType,
        complexity: example.complexity,
        style: example.style,
        dependencies: ['three'],
        description: example.description
      }
    })
  }, [handleComponentGenerated])

  return (
    <div className="app">
      <div className="app-content">
        <div className="left-panel">
          <div className="chat-container">
            <div className="chat-messages">
              <ComponentHistory
                components={generatedComponents}
                onClearScene={handleClearScene}
              />
            </div>
            
            <div className="chat-suggestions">
              <ExampleComponents onUseExample={handleUseExample} />
            </div>
            
            <div className="chat-input-area">
              <ComponentGenerator
                onComponentGenerated={handleComponentGenerated}
                onError={handleGenerationError}
                isGenerating={isGenerating}
                setIsGenerating={setIsGenerating}
              />
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="canvas-container">
            <ErrorBoundary>
              <Canvas
                ref={canvasRef}
                camera={{ position: [5, 5, 5], fov: 75 }}
                shadows
              >
                <Scene3D components={generatedComponents} />
                <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
                <Environment preset="sunset" />
              </Canvas>
            </ErrorBoundary>
            
            {isGenerating && (
              <div className="loading-overlay">
                <LoadingSpinner />
                <p>Generating 3D component...</p>
              </div>
            )}
            
            {error && (
              <div className="error-overlay">
                <p>Error: {error}</p>
                <button onClick={() => setError(null)}>Dismiss</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
