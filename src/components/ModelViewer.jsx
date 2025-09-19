import { Environment, OrbitControls, Stage } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import React, { Suspense, useEffect, useState } from 'react'

import { Byd_2024 } from './models/2024_byd_sealion_7'





const ModelViewer = () => {
    const[webglSupported,setWebglSupported]=useState(true)

    useEffect(()=>{
        try {
            const canvas =document.createElement("canvas")
            const gl =canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
            if(!gl) setWebglSupported(false)
        } catch (error) {
            setWebglSupported(false)
        }
    },[])

    if(!webglSupported) return <div>
        WebGL not supported on this device.
    </div>
  return <Canvas camera={{position:[0,0.1,0.2],fov:20}} gl={{
    antialias:true,
    preserveDrawingBuffer:"high-perfomance"
  }}
    style={{width:"100%",height:"100%"}}

    onCreated={({gl})=>{
        gl.getContext().canvas.addEventListener("webglcontextlost",(e)=>{
            e.preventDefault()
                alert("WebGL context lost - reload the page.")
        })
    }}
  >

    <Suspense fallback={null}>
        <Stage environment="city" intensity={0.6}>
            {/* <Model/> */}
            <Byd_2024 />
        </Stage>

        <Environment preset='city'/>

        <OrbitControls
            enableZoom={true}
            enableRotate={true}
            enablePan={false}
            autoRotateSpeed={1}
            // minDistance={6}
            // maxDistance={12}
            // maxPolarAngle={Math.PI / 2 - 0.1}
        />
    </Suspense>

  </Canvas>
}

export default ModelViewer