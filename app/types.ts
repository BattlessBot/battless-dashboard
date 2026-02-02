export interface Subtask {
  id: string
  title: string
  status: 'pending' | 'in-progress' | 'done'
  startedAt?: string
  completedAt?: string
}

export interface Task {
  id: string
  title: string
  description?: string
  status: 'planning' | 'in-progress' | 'review' | 'done'
  startedAt: string
  completedAt?: string
  subtasks: Subtask[]
  tools: string[]
}
