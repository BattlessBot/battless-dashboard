'use client'

import { Task } from '../types'

interface HistoryTimelineProps {
  tasks: Task[]
}

function formatDate(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function formatDuration(startedAt: string, completedAt?: string): string {
  const start = new Date(startedAt)
  const end = completedAt ? new Date(completedAt) : new Date()
  const diffMs = end.getTime() - start.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  
  if (diffHours > 0) {
    return `${diffHours}h ${diffMins % 60}m`
  }
  return `${diffMins}m`
}

export default function HistoryTimeline({ tasks }: HistoryTimelineProps) {
  if (tasks.length === 0) {
    return (
      <div className="bg-bg-card border border-white/[0.06] rounded-2xl p-6">
        <p className="text-muted text-sm mb-4">History</p>
        <p className="text-secondary text-sm">No completed tasks yet.</p>
      </div>
    )
  }
  
  return (
    <div className="bg-bg-card border border-white/[0.06] rounded-2xl p-6">
      <p className="text-muted text-sm mb-4">History</p>
      
      <div className="space-y-4">
        {tasks.map(task => (
          <div 
            key={task.id}
            className="p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-medium">{task.title}</h3>
              <span className="text-xs text-muted">{formatDate(task.completedAt || task.startedAt)}</span>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-muted">
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12,6 12,12 16,14"/>
                </svg>
                <span>{formatDuration(task.startedAt, task.completedAt)}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                </svg>
                <span>{task.tools.join(', ')}</span>
              </div>
            </div>
            
            {task.subtasks.length > 0 && (
              <div className="mt-3 pt-3 border-t border-white/[0.06]">
                <p className="text-xs text-muted mb-2">{task.subtasks.length} subtasks</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
