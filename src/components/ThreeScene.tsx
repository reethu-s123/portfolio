import React, { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, MeshWobbleMaterial, Html } from '@react-three/drei'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

import ModelLoader from './ModelLoader'
import InteractiveHead from './InteractiveHead'
import AvatarPlane from './AvatarPlane'

function FloatingMesh(){
  const ref = useRef<any>()
  useFrame((state, delta) => {
    if(ref.current){
      ref.current.rotation.y += delta * 0.2
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.6
    }
  })
  return (
    <mesh ref={ref} castShadow position={[0,0,0]}>
      <icosahedronGeometry args={[1.2, 3]} />
      <MeshWobbleMaterial factor={0.6} speed={1.2} color="#b7c9a2" emissive="#35402f" />
    </mesh>
  )
}

export default function ThreeScene(){
  const [isMobile, setIsMobile] = useState(false)
  const [hasModel, setHasModel] = useState(false)
  const [hasAvatar, setHasAvatar] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setIsMobile(window.innerWidth < 720)
    const onResize = () => setIsMobile(window.innerWidth < 720)
    window.addEventListener('resize', onResize)

    let cancelled = false
    Promise.all([
      fetch('/assets/model.glb', { method: 'HEAD' }).catch(() => ({ ok: false })),
      fetch('/assets/avatar.png', { method: 'HEAD' }).catch(() => ({ ok: false }))
    ])
    .then(([m, a]) => {
      if(cancelled) return
      setHasModel(m && (m as any).ok)
      setHasAvatar(a && (a as any).ok)
      if(!(a && (a as any).ok)){
        const img = new Image()
        img.src = '/assets/avatar.png'
        img.onload = () => { if(!cancelled) setHasAvatar(true) }
      }
    })

    return () => {
      cancelled = true
      window.removeEventListener('resize', onResize)
    }
  }, [])

  if (!mounted) return <div className="three-canvas" aria-hidden="true" />

  return (
    <div className="three-canvas" role="img" aria-label="Stylized interactive 3D avatar">
      <Canvas shadows dpr={Math.min(2, typeof window !== 'undefined' ? window.devicePixelRatio : 1)} camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
        <Suspense fallback={<Html center>Loading avatar…</Html>}>
          {hasModel ? <ModelLoader src="/assets/model.glb" /> : hasAvatar ? <><FloatingMesh /><AvatarPlane src="/assets/avatar.png" position={[1.4, -0.1, 0]} scale={1.0} /></> : <><FloatingMesh /><InteractiveHead position={[1.4, -0.1, 0]} scale={1.0} /></>}
        </Suspense>
        {!isMobile && <OrbitControls enablePan={false} enableZoom={false} />}
      </Canvas>
    </div>
  )
}
