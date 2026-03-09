import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// Sticker
import StickerList from './components/Stickers/StickerList';

function App() {

  return (
    <>
     <div style={{ padding: '20px' }}>
      <h1>Sticker App</h1>
      <StickerList />
    </div>
    </>
  )
}

export default App
