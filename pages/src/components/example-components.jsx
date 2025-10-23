import React from 'react'
import { Box, Download, Code } from 'lucide-react'
import './example-components.css'

export function ExampleComponents({ onUseExample }) {
  const examples = [
    {
      id: 'golden-cube',
      title: 'Golden Cube',
      description: 'A spinning golden cube with glowing edges',
      componentType: 'geometry',
      complexity: 'simple',
      style: 'realistic'
    },
    {
      id: 'rainbow-crystal',
      title: 'Rainbow Crystal',
      description: 'A floating crystal with rainbow reflections that pulses and rotates',
      componentType: 'animation',
      complexity: 'complex',
      style: 'abstract'
    },
    {
      id: 'mechanical-gear',
      title: 'Mechanical Gear',
      description: 'A mechanical gear with rotating parts and metallic surface',
      componentType: 'geometry',
      complexity: 'medium',
      style: 'realistic'
    },
    {
      id: 'floating-sphere',
      title: 'Floating Sphere',
      description: 'A smooth sphere that floats and changes color',
      componentType: 'animation',
      complexity: 'simple',
      style: 'minimal'
    }
  ]

  return (
    <div className="suggestions-container">
      {examples.map((example) => (
        <div 
          key={example.id} 
          className="chat-suggestion-item"
          onClick={() => onUseExample(example)}
        >
          <div className="chat-suggestion-content">
            <div className="chat-suggestion-title">{example.title}</div>
            <div className="chat-suggestion-desc">{example.description}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
