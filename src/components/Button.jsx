import { ArrowUpRight } from '@phosphor-icons/react'

export default function Button({ as: Tag = 'a', className = '', children, ...rest }) {
  return <Tag className={`btn ${className}`} {...rest}>{children}<span className="btn__dot"><ArrowUpRight weight="bold" aria-hidden="true" /></span></Tag>
}
