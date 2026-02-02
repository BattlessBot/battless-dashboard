import { Task } from './types'

export const tasks: Task[] = [
  {
    id: '1',
    title: 'Build Dashboard Tracker',
    description: 'Create a dashboard to track what Battless is working on',
    status: 'done',
    completedAt: '2026-02-02T04:47:00Z',
    startedAt: '2026-02-02T04:30:00Z',
    subtasks: [
      { id: '1-1', title: 'Interview user for requirements', status: 'done', startedAt: '2026-02-02T04:30:00Z', completedAt: '2026-02-02T04:40:00Z' },
      { id: '1-2', title: 'Scaffold Next.js project', status: 'done', startedAt: '2026-02-02T04:41:00Z', completedAt: '2026-02-02T04:42:00Z' },
      { id: '1-3', title: 'Build Current Task component', status: 'done', startedAt: '2026-02-02T04:42:00Z', completedAt: '2026-02-02T04:44:00Z' },
      { id: '1-4', title: 'Build History Timeline', status: 'done', startedAt: '2026-02-02T04:44:00Z', completedAt: '2026-02-02T04:45:00Z' },
      { id: '1-5', title: 'Style with Linear aesthetic', status: 'done', startedAt: '2026-02-02T04:45:00Z', completedAt: '2026-02-02T04:46:00Z' },
      { id: '1-6', title: 'Deploy to Vercel', status: 'done', startedAt: '2026-02-02T04:46:00Z', completedAt: '2026-02-02T04:47:00Z' },
    ],
    tools: ['Next.js', 'Tailwind CSS', 'Vercel']
  }
]

export function getCurrentTask(): Task | undefined {
  return tasks.find(t => t.status !== 'done')
}

export function getCompletedTasks(): Task[] {
  return tasks.filter(t => t.status === 'done').sort((a, b) => 
    new Date(b.completedAt || 0).getTime() - new Date(a.completedAt || 0).getTime()
  )
}
