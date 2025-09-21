"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { useToast } from "@/hooks/use-toast"
import { materialityTags } from "@/src/mocks/data"
import { Filter, RotateCcw, Settings } from "lucide-react"

interface ClausesFiltersProps {
  selectedTags: string[]
  onTagsChange: (tags: string[]) => void
  showHighImpact: boolean
  onHighImpactChange: (show: boolean) => void
  showHighConfidence: boolean
  onHighConfidenceChange: (show: boolean) => void
}

export function ClausesFilters({
  selectedTags,
  onTagsChange,
  showHighImpact,
  onHighImpactChange,
  showHighConfidence,
  onHighConfidenceChange,
}: ClausesFiltersProps) {
  const [confidenceRange, setConfidenceRange] = useState([0, 100])
  const { toast } = useToast()

  const toggleTag = (tag: string) => {
    const newTags = selectedTags.includes(tag) ? selectedTags.filter((t) => t !== tag) : [...selectedTags, tag]
    onTagsChange(newTags)
  }

  const resetFilters = () => {
    onTagsChange([])
    setConfidenceRange([0, 100])
    onHighImpactChange(false)
    onHighConfidenceChange(false)
    toast({
      title: "Filters reset",
      description: "All filters have been cleared.",
    })
  }

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-medium mb-3">Materiality Tags</h3>
        <div className="space-y-2">
          {materialityTags.map((tag) => (
            <div key={tag} className="flex items-center space-x-2">
              <Checkbox id={tag} checked={selectedTags.includes(tag)} onCheckedChange={() => toggleTag(tag)} />
              <Label htmlFor={tag} className="text-sm">
                {tag}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-medium mb-3">Confidence Range</h3>
        <div className="space-y-3">
          <Slider
            value={confidenceRange}
            onValueChange={setConfidenceRange}
            max={100}
            min={0}
            step={5}
            className="w-full"
            disabled
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{confidenceRange[0]}%</span>
            <span>{confidenceRange[1]}%</span>
          </div>
          <p className="text-xs text-muted-foreground">Confidence slider disabled in demo</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium">Quick Filters</h3>

        <div className="flex items-center justify-between">
          <Label htmlFor="high-impact" className="text-sm">
            Show only high-impact
          </Label>
          <Switch id="high-impact" checked={showHighImpact} onCheckedChange={onHighImpactChange} />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="high-confidence" className="text-sm">
            Show only high-confidence (&gt;70%)
          </Label>
          <Switch id="high-confidence" checked={showHighConfidence} onCheckedChange={onHighConfidenceChange} />
        </div>
      </div>

      <Button variant="outline" onClick={resetFilters} className="w-full bg-transparent">
        <RotateCcw className="h-4 w-4 mr-2" />
        Reset Filters
      </Button>
    </div>
  )

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden lg:block">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <FilterContent />
          </CardContent>
        </Card>
      </div>

      {/* Mobile Filters */}
      <div className="lg:hidden">
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline" className="w-full bg-transparent">
              <Settings className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters
              </DrawerTitle>
            </DrawerHeader>
            <div className="p-4">
              <FilterContent />
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </>
  )
}
