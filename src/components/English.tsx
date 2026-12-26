import type { CSSProperties, ElementType, ReactNode } from 'react'

type EnglishProps = {
  children: ReactNode
  className?: string
  as?: ElementType
  block?: boolean
  style?: CSSProperties
}

export function English({ children, className = '', as, block = false, style }: EnglishProps) {
  const Tag = as ?? (block ? 'div' : 'span')
  return (
    <Tag dir="ltr" lang="en" className={`en ${block ? 'block' : 'inline-block'} ${className}`} style={style}>
      {children}
    </Tag>
  )
}
