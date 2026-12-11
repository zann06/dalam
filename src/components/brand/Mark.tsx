import { Wordmark } from './Wordmark'

export function Mark(props: Omit<Parameters<typeof Wordmark>[0], 'compact'>) {
  return <Wordmark size={32} {...props} compact />
}
