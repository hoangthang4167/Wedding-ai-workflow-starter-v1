import './App.css'
import { mockInvitation } from './data/mockInvitation'
import { HeroSection } from './features/invitation/HeroSection'

function App() {
  return (
    <div className="app">
      <main>
        <HeroSection invitation={mockInvitation} />
      </main>
    </div>
  )
}

export default App