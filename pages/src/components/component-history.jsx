import React from 'react'
import { History, Trash2, Eye } from 'lucide-react'
import './component-history.css'

export function ComponentHistory({ components, onClearScene }) {
  return (
    <>
      {components.length === 0 ? (
        <div className="empty-state">
          <Eye size={32} />
          <p>No components generated yet</p>
          <span>Describe a 3D component below to get started</span>
        </div>
      ) : (
        <>
          {components.map((component, index) => (
            <div key={index} className="chat-message user">
              <div className="chat-message-content">
                {component.metadata.description}
              </div>
              <div className="chat-message-meta">
                <span className="item-type">{component.metadata.componentType}</span>
                <span className="item-complexity">{component.metadata.complexity}</span>
                <span className="item-style">{component.metadata.style}</span>
              </div>
            </div>
          ))}
          
          {components.length > 1 && (
            <div className="chat-message assistant">
              <div className="chat-message-content">
                Generated {components.length} components
              </div>
              <div className="chat-message-actions">
                <button 
                  onClick={onClearScene}
                  className="clear-button"
                  title="Clear all components"
                >
                  <Trash2 size={14} />
                  Clear All
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </>
  )
}
