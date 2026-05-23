'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

/* -----------------------------
   3. New Project Dropdown UX
--------------------------------*/
export function NewProjectOptions() {
  return (
    <Card className="w-64">
      <CardContent className="p-2">
        <Button variant="ghost" className="w-full justify-start">Known Parameters</Button>
        <Button variant="ghost" className="w-full justify-start">Unknown Parameters</Button>
      </CardContent>
    </Card>
  )
}
