import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './TaskCard.module.css'

export type TaskCardProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  title: ReactNode
  description: ReactNode
}

/** Задача клиента с прямым переходом к действию. */
export function TaskCard({ title, description, className, ...props }: TaskCardProps) {
  return <button type="button" className={[styles.root, className].filter(Boolean).join(' ')} {...props}>
    <span className={styles.title}>{title}</span>
    <span className={styles.description}>{description}</span>
  </button>
}

export default TaskCard
