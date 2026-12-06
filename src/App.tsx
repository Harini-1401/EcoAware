import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { GameProvider } from '@/context/GameContext'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { ToastViewport } from '@/components/common/Toast'
import { CelebrationOverlay } from '@/components/game/CelebrationOverlay'

import Home from '@/pages/Home'
import EcoWorld from '@/pages/EcoWorld'
import EcoMissions from '@/pages/EcoMissions'
import MiniGames from '@/pages/MiniGames'
import KnowledgeHub from '@/pages/KnowledgeHub'
import Achievements from '@/pages/Achievements'
import MyProgress from '@/pages/MyProgress'
import Settings from '@/pages/Settings'
import NotFound from '@/pages/NotFound'

import RecyclingRush from '@/games/RecyclingRush'
import EcoQuiz from '@/games/EcoQuiz'
import WaterGuardian from '@/games/WaterGuardian'

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/eco-world" element={<EcoWorld />} />
              <Route path="/missions" element={<EcoMissions />} />
              <Route path="/mini-games" element={<MiniGames />} />
              <Route path="/mini-games/recycling-rush" element={<RecyclingRush />} />
              <Route path="/mini-games/eco-quiz" element={<EcoQuiz />} />
              <Route path="/mini-games/water-guardian" element={<WaterGuardian />} />
              <Route path="/knowledge" element={<KnowledgeHub />} />
              <Route path="/knowledge/:topicId" element={<KnowledgeHub />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/progress" element={<MyProgress />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <ToastViewport />
        <CelebrationOverlay />
      </BrowserRouter>
    </GameProvider>
  )
}
