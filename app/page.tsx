import { getCurrentTask, getCompletedTasks } from './data'
import CurrentTask from './components/CurrentTask'
import HistoryTimeline from './components/HistoryTimeline'

export default function Home() {
  const currentTask = getCurrentTask()
  const completedTasks = getCompletedTasks()
  
  return (
    <main className="min-h-screen bg-bg p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-xl">
              🤖
            </div>
            <div>
              <h1 className="text-xl font-semibold">Battless Dashboard</h1>
              <p className="text-sm text-muted">What I'm working on</p>
            </div>
          </div>
        </header>
        
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {currentTask ? (
              <CurrentTask task={currentTask} />
            ) : (
              <div className="bg-bg-card border border-white/[0.06] rounded-2xl p-6">
                <p className="text-muted">No active task. Waiting for instructions... 👀</p>
              </div>
            )}
          </div>
          
          <div className="lg:col-span-1">
            <HistoryTimeline tasks={completedTasks} />
          </div>
        </div>
      </div>
    </main>
  )
}
