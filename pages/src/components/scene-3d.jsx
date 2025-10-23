import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'

export function Scene3D({ components }) {
  const [error, setError] = useState(null)
  const meshRef = useRef()
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5
    }
  })

  const renderComponent = () => {
    if (!components.length) return null
    
    try {
      const description = components[0].metadata.description.toLowerCase()
      
      if (description.includes('cube') || description.includes('box')) {
        return (
          <mesh ref={meshRef}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial 
              color={description.includes('gold') ? '#ffd700' : description.includes('red') ? '#ff0000' : '#3b82f6'}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        )
      } else if (description.includes('sphere') || description.includes('ball')) {
        return (
          <mesh ref={meshRef}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial 
              color={description.includes('blue') ? '#3b82f6' : '#10b981'}
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        )
      } else if (description.includes('crystal') || description.includes('diamond')) {
        return (
          <mesh ref={meshRef}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial 
              color="#ffffff"
              transparent
              opacity={0.8}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        )
      } else if (description.includes('gear') || description.includes('mechanical')) {
        return (
          <mesh ref={meshRef}>
            <cylinderGeometry args={[1, 1, 0.3, 8]} />
            <meshStandardMaterial 
              color="#6b7280"
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        )
      } else {
        return (
          <mesh ref={meshRef}>
            <coneGeometry args={[1, 2, 8]} />
            <meshStandardMaterial color="#10b981" />
          </mesh>
        )
      }
    } catch (error) {
      console.error('Error rendering component:', error)
      setError(error.message)
      
      return (
        <mesh ref={meshRef}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
      )
    }
  }

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      
      {renderComponent()}
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#374151" transparent opacity={0.3} />
      </mesh>
      
      {error && (
        <Text
          position={[0, 3, 0]}
          fontSize={0.8}
          color="#ef4444"
          anchorX="center"
          anchorY="middle"
        >
          Component Generation Error
        </Text>
      )}
    </>
  )
}
