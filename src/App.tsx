import { AppProviders } from '@/components/app-providers'
import { ShadcnShowcase } from '@/components/shadcn-showcase'

function App() {
  return (
    <AppProviders>
      <main className="min-h-screen bg-background">
        <ShadcnShowcase />
      </main>
    </AppProviders>
  )
}

export default App
