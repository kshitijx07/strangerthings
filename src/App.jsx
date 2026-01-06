import React from 'react'
import { Routes, Route } from "react-router-dom"

import CustomCursor from './components/CustomCursor'
import AudioAmbience from './components/AudioAmbience'

import Landing from "./pages/Landing"
import WillVecna from "./pages/WillVecna"
import ElevenMike from "./pages/ElevenMike"
import LucasMax from "./pages/LucasMax"

function App() {
    return (
        <>
            <CustomCursor />
            <AudioAmbience />
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/will-vecna" element={<WillVecna />} />
                <Route path="/eleven-mike" element={<ElevenMike />} />
                <Route path="/lucas-max" element={<LucasMax />} />
            </Routes>
        </>
    )
}

export default App
