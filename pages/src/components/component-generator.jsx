import React, { useState } from 'react'
import { Wand2, Settings, Sparkles } from 'lucide-react'
import { componentApi } from '../services/component-api'
import './component-generator.css'

export function ComponentGenerator({ onComponentGenerated, onError, isGenerating, setIsGenerating }) {
  const [formData, setFormData] = useState({
    description: '',
    componentType: 'geometry',
    complexity: 'medium',
    style: 'realistic'
  })
  const [errors, setErrors] = useState({})

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      setErrors({})
      setIsGenerating(true)

      const result = await componentApi.generateComponent(formData)
      onComponentGenerated(result)
      
      setFormData(prev => ({ ...prev, description: '' }))
      
    } catch (error) {
      console.error('Generation error:', error)
      
      if (error.message.includes('Validation error')) {
        const fieldErrors = { description: error.message }
        setErrors(fieldErrors)
      } else {
        onError(error)
      }
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="chat-input-area">
      <form onSubmit={handleSubmit} className="generator-form">
        <div className="input-row">
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="Describe your 3D component..."
            rows={2}
            disabled={isGenerating}
            className="chat-input"
          />
          <button 
            type="submit" 
            className="generate-button chat-send-button"
            disabled={isGenerating || !formData.description.trim()}
          >
            {isGenerating ? (
              <div className="spinner" />
            ) : (
              <Wand2 size={20} />
            )}
          </button>
        </div>
        
        {errors.description && (
          <span className="error-message">{errors.description}</span>
        )}

        <div className="options-row">
          <select
            id="componentType"
            value={formData.componentType}
            onChange={(e) => handleInputChange('componentType', e.target.value)}
            disabled={isGenerating}
            className="chat-select"
          >
            <option value="geometry">Geometry</option>
            <option value="material">Material</option>
            <option value="lighting">Lighting</option>
            <option value="animation">Animation</option>
            <option value="scene">Scene</option>
          </select>

          <select
            id="complexity"
            value={formData.complexity}
            onChange={(e) => handleInputChange('complexity', e.target.value)}
            disabled={isGenerating}
            className="chat-select"
          >
            <option value="simple">Simple</option>
            <option value="medium">Medium</option>
            <option value="complex">Complex</option>
          </select>

          <select
            id="style"
            value={formData.style}
            onChange={(e) => handleInputChange('style', e.target.value)}
            disabled={isGenerating}
            className="chat-select"
          >
            <option value="realistic">Realistic</option>
            <option value="cartoon">Cartoon</option>
            <option value="abstract">Abstract</option>
            <option value="minimal">Minimal</option>
          </select>
        </div>
      </form>
    </div>
  )
}
