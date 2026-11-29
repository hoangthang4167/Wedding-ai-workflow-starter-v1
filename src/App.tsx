import './App.css'
import { mockInvitation } from './data/mockInvitation'
import { HeroSection } from './features/invitation/HeroSection'
import { MessageSection } from './features/invitation/MessageSection'

function App() {
  return (
    <div className="app">
      <main>
        <HeroSection invitation={mockInvitation} />
        <MessageSection invitation={mockInvitation} />
      </main>
    </div>
  )
}

export default App