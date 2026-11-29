import './App.css'
import { mockInvitation } from './data/mockInvitation'
import { HeroSection } from './features/invitation/HeroSection'
import { MessageSection } from './features/invitation/MessageSection'
import { RsvpSection } from './features/invitation/RsvpSection'

function App() {
  return (
    <div className="app">
      <main>
        <HeroSection invitation={mockInvitation} />
        <MessageSection invitation={mockInvitation} />
        <RsvpSection invitation={mockInvitation} />
      </main>
    </div>
  )
}

export default App