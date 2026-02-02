'use client'

import { Task } from '../types'

interface CurrentTaskProps {
  task: Task
}

function formatDuration(startedAt: string): string {
  const start = new Date(startedAt)
  const now = new Date()
  const diffMs = now.getTime() - start.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  
  if (diffHours > 0) {
    return `${diffHours}h ${diffMins % 60}m`
  }
  return `${diffMins}m`
}

function StatusBadge({ status }: { status: Task['status'] }) {
  const colors = {
    'planning': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    'in-progress': 'bg-accent/10 text-accent border-accent/20',
    'review': 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    'done': 'bg-muted/10 text-muted border-muted/20',
  }
  
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${colors[status]}`}>
      {status.replace('-', ' ')}
    </span>
  )
}

export default function CurrentTask({ task }: CurrentTaskProps) {
  const completedCount = task.subtasks.filter(s => s.status === 'done').length
  const totalCount = task.subtasks.length
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0
  
  return (
    <div className="bg-bg-card border border-white/[0.06] rounded-2xl p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-muted text-sm mb-2">Current Task</p>
          <h1 className="text-2xl font-semibold mb-2">{task.title}</h1>
          {task.description && (
            <p className="text-secondary">{task.description}</p>
          )}
        </div>
        <StatusBadge status={task.status} />
      </div>
      
      <div className="flex items-center gap-6 mb-6 text-sm">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12,6 12,12 16,14"/>
          </svg>
          <span className="text-muted">{formatDuration(task.startedAt)}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
          </svg>
          <span className="text-muted">{task.tools.join(', ')}</span>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-secondary">Progress</span>
          <span className="text-sm text-muted">{completedCount}/{totalCount}</span>
        </div>
        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-accent transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      
      <div className="space-y-2">
        {task.subtasks.map(subtask => (
          <div 
            key={subtask.id}
            className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02]"
          >
            <div className={`
              w-5 h-5 rounded border flex items-center justify-center
              ${subtask.status === 'done' 
                ? 'bg-accent border-accent' 
                : subtask.status === 'in-progress'
                ? 'border-accent'
                : 'border-white/10'
              }
            `}>
              {subtask.status === 'done' && (
                <svg className="w-3 h-3 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20,6 9,17 4,12"/>
                </svg>
              )}
              {subtask.status === 'in-progress' && (
                <div className="w-2 h-2 bg-accent rounded-full"/>
              )}
            </div>
            <span className={`
              text-sm
              ${subtask.status === 'done' ? 'text-muted line-through' : 'text-secondary'}
            `}>
              {subtask.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
