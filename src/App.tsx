import { AppProvider, useApp } from './context/AppContext'
import { BottomNav } from './components/BottomNav'
import { Academic } from './screens/Academic'
import { DailySession } from './screens/DailySession'
import { DialoguePlayer } from './screens/DialoguePlayer'
import { Everyday } from './screens/Everyday'
import { GrammarLesson } from './screens/GrammarLesson'
import { Home } from './screens/Home'
import { Onboarding } from './screens/Onboarding'
import { PhrasePractice } from './screens/PhrasePractice'
import { Placement } from './screens/Placement'
import { Profile } from './screens/Profile'
import { ReadingLab } from './screens/ReadingLab'
import { Reviews } from './screens/Reviews'
import { ShadowingLab } from './screens/ShadowingLab'
import { VocabStudy } from './screens/VocabStudy'

function Shell() {
  const { state, tab, overlay } = useApp()

  if (!state.onboarded && overlay?.kind !== 'placement') {
    return (
      <div className="app-shell">
        <div className="app-frame">
          <Onboarding />
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <div className="app-frame">
        {overlay?.kind === 'daily' && <DailySession />}
        {overlay?.kind === 'grammar' && <GrammarLesson id={overlay.id} />}
        {overlay?.kind === 'reading' && <ReadingLab id={overlay.id} />}
        {overlay?.kind === 'dialogue' && <DialoguePlayer id={overlay.id} />}
        {overlay?.kind === 'shadow' && <ShadowingLab />}
        {overlay?.kind === 'phrases' && <PhrasePractice />}
        {overlay?.kind === 'vocab' && <VocabStudy filter={overlay.filter} />}
        {overlay?.kind === 'placement' && <Placement />}
        {!overlay && (
          <>
            {tab === 'home' && <Home />}
            {tab === 'academic' && <Academic />}
            {tab === 'everyday' && <Everyday />}
            {tab === 'reviews' && <Reviews />}
            {tab === 'profile' && <Profile />}
            <BottomNav />
          </>
        )}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  )
}
