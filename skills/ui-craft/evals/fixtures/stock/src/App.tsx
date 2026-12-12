import { LayoutGrid, ListOrdered, Sprout } from "lucide-react"

import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import Plots from "@/screens/Plots"
import WaitingList from "@/screens/WaitingList"

// Screens are chosen with ?screen=<id>. A new screen: add a file in src/screens, then a row here.
const screens = [
  { id: "plots", title: "Plots", icon: LayoutGrid, component: Plots },
  { id: "waiting-list", title: "Waiting list", icon: ListOrdered, component: WaitingList },
]

export default function App() {
  const id = new URLSearchParams(window.location.search).get("screen") ?? "plots"
  const current = screens.find((s) => s.id === id) ?? screens[0]
  const Screen = current.component
  return (
    <div className="flex min-h-svh flex-col md:flex-row">
      <aside className="bg-sidebar text-sidebar-foreground border-sidebar-border flex flex-col gap-4 border-b p-4 md:w-60 md:border-r md:border-b-0">
        <div className="flex items-center gap-2 px-2">
          <div className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg">
            <Sprout className="size-4" />
          </div>
          <div className="grid leading-tight">
            <span className="text-sm font-semibold">Greenacre Lane</span>
            <span className="text-muted-foreground text-xs">Allotment Society</span>
          </div>
        </div>
        <Separator className="hidden md:block" />
        <nav aria-label="Main" className="flex gap-1 md:flex-col">
          {screens.map((s) => (
            <a
              key={s.id}
              href={`?screen=${s.id}`}
              aria-current={s.id === current.id ? "page" : undefined}
              className={cn(
                "hover:bg-sidebar-accent flex h-9 items-center gap-2 rounded-md px-2 text-sm",
                s.id === current.id && "bg-sidebar-accent font-medium"
              )}
            >
              <s.icon className="size-4" />
              {s.title}
            </a>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-4 md:p-8">
        <Screen />
      </main>
    </div>
  )
}
