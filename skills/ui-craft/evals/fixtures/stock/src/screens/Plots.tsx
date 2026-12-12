import { Plus } from "lucide-react"

import { plots } from "@/data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const statusVariant = { Let: "secondary", Vacant: "outline", "Notice given": "default", Overgrown: "destructive" } as const

export default function Plots() {
  const vacant = plots.filter((p) => p.status === "Vacant").length
  const rent = plots.filter((p) => p.holder).reduce((sum, p) => sum + p.rent, 0)
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Plots</h1>
          <p className="text-muted-foreground text-sm">Every plot on the Greenacre Lane site and who holds it.</p>
        </div>
        <Button>
          <Plus />
          Add plot
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Plots</CardDescription>
            <CardTitle className="text-2xl">{plots.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Vacant</CardDescription>
            <CardTitle className="text-2xl">{vacant}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Rent due this year</CardDescription>
            <CardTitle className="text-2xl">£{rent}</CardTitle>
          </CardHeader>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All plots</CardTitle>
          <CardDescription>Rents are set at the AGM each March.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Plot</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Holder</TableHead>
                <TableHead>Since</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Rent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {plots.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.id}</TableCell>
                  <TableCell>{p.size}</TableCell>
                  <TableCell>{p.holder ?? <span className="text-muted-foreground">None</span>}</TableCell>
                  <TableCell>{p.since ?? ""}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[p.status]}>{p.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">£{p.rent}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
