import { Search } from "lucide-react"
import { useState } from "react"

import { waitingList } from "@/data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function WaitingList() {
  const [query, setQuery] = useState("")
  const rows = waitingList.filter((a) => a.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Waiting list</h1>
        <p className="text-muted-foreground text-sm">Offers go out in this order when a plot of the right size comes free.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{waitingList.length} people waiting</CardTitle>
          <CardDescription>Applicants must live in a GL1 to GL4 postcode.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid max-w-sm gap-2">
            <Label htmlFor="search">Find an applicant</Label>
            <div className="relative">
              <Search className="text-muted-foreground absolute top-2.5 left-2.5 size-4" />
              <Input id="search" className="pl-8" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Applied</TableHead>
                <TableHead>Wants</TableHead>
                <TableHead>Postcode</TableHead>
                <TableHead className="text-right">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((a) => (
                <TableRow key={a.position}>
                  <TableCell>{a.position}</TableCell>
                  <TableCell className="font-medium">{a.name}</TableCell>
                  <TableCell>{a.applied}</TableCell>
                  <TableCell>{a.wants}</TableCell>
                  <TableCell>{a.postcode}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">Offer plot</Button>
                  </TableCell>
                </TableRow>
              ))}
              {rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-muted-foreground h-24 text-center">No one on the list matches "{query}".</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
