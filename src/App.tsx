import './App.css'
import { mockInvitation } from './data/mockInvitation'

function App() {
  const { couple, weddingDate } = mockInvitation

  return (
    <div className="app">
      <main>
        <p className="app-label">Wedding Invitation Platform — FE-001 Foundation</p>
        <h1 className="app-heading">
          {couple.person1.name} &amp; {couple.person2.name}
        </h1>
        <p className="app-date">
          <time dateTime={weddingDate}>{weddingDate}</time>
        </p>
        <p className="app-note">
          Placeholder — visual design not yet approved. Components will be built in subsequent tasks.
        </p>
      </main>
    </div>
  )
}

export default App
