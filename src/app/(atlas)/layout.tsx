import { ViewerRoute } from '@/components/explorer/ViewerRoute'

export default function AtlasLayout({ children }: { children: React.ReactNode }) {
  return <ViewerRoute>{children}</ViewerRoute>
}
