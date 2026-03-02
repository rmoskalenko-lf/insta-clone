import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ChakraProvider, defaultConfig, defineConfig, createSystem } from '@chakra-ui/react'
import { BrowserRouter } from 'react-router-dom'
import { ColorModeProvider } from './components/ui/color-mode.tsx'

const config = defineConfig({
  theme: {
    tokens: {
      colors: {},
    }
  },
})

const system = createSystem(defaultConfig, config);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <ChakraProvider value={system}>
      <ColorModeProvider>
        <App />
      </ColorModeProvider>
    </ChakraProvider>
    </BrowserRouter>
  </StrictMode>,
)
