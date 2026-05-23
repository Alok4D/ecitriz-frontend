'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useRef } from 'react'

export function DescribeProblemPage({
  onNext,
  onBack,
}: {
  onNext: () => void
  onBack: () => void
}) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Describe the Problem</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            <Textarea
              placeholder="Describe your problem here..."
              className="min-h-[160px]"
            />

            <div className="border border-dashed rounded-xl p-6 text-center space-y-3">
              <p className="text-sm text-muted-foreground">
                Or upload a Kano survey file (CSV)
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    console.log('Uploaded file:', file)
                    // TODO: save file to state or upload to server
                  }
                }}
              />

              <Button
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
              >
                Upload Kano Survey CSV
              </Button>
            </div>


            <div className="space-y-2">
              <label className="text-sm font-medium">
                Select how much conflict you want
              </label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select conflict level" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5].map(level => (
                    <SelectItem key={level} value={String(level)}>
                      {level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>

          {/* ✅ ACTION FOOTER (THIS FIXES IT) */}
          <div className="flex gap-4 p-6 border-t">
            <Button variant="outline" onClick={onBack}>
              Back
            </Button>
            <Button
              className="flex-1 w-full max-w-md mx-auto block h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
              onClick={onNext}>
              Analyse the Problem and Generate Contradictions
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
