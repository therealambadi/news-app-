"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Search, 
  Plus, 
  TrendingUp, 
  DollarSign, 
  Users, 
  MapPin,
  Calendar,
  ExternalLink,
  Bell,
  Star
} from "lucide-react"

// Removed mockTrackedCompanies. Now using live data from Supabase.

import { useTrackedCompanies } from "@/hooks/use-tracked-companies"

// For production, get userId from auth context/session. Here, pass as prop.
interface CompanyTrackerProps {
  userId: string
}

export default function CompanyTracker({ userId }: CompanyTrackerProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [showAddCompany, setShowAddCompany] = useState(false)
  const { data: companies, isLoading, error } = useTrackedCompanies(userId)

  // Filter companies by search
  const filteredCompanies = (companies || []).filter((company: any) =>
    company.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-black mb-2">COMPANY TRACKER</h2>
          <p className="text-gray-600">Track companies and get notified of major updates</p>
        </div>
        <Button 
          onClick={() => setShowAddCompany(true)}
          className="bg-black hover:bg-black/80 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Company
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
        <Input
          placeholder="Search companies..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 border-2 border-black rounded-xl"
        />
      </div>

      {/* Tracked Companies */}
      <div className="grid gap-4">
        {isLoading ? (
          <div className="text-gray-500 text-center py-8">Loading companies...</div>
        ) : error ? (
          <div className="text-red-500 text-center py-8">Failed to load companies.</div>
        ) : filteredCompanies.length === 0 ? (
          <div className="text-gray-500 text-center py-8">No tracked companies found.</div>
        ) : (
          filteredCompanies.map((company: any) => (
            <Card key={company.id} className="border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16 border-2 border-black">
                    <AvatarImage src={company.logo} />
                    <AvatarFallback className="bg-gray-200 font-bold text-lg">
                      {company.name?.charAt(0) || "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-black">{company.name}</h3>
                      {company.trending && (
                        <Badge className="bg-red-500 text-white border-2 border-black font-bold">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          TRENDING
                        </Badge>
                      )}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                      <div className="flex items-center gap-1">
                        <Badge variant="outline" className="border-2 border-black font-bold text-xs">
                          {company.sector}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span className="text-sm font-bold">{company.hq}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span className="text-sm font-bold">{company.employees}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" />
                        <span className="text-sm font-bold">{company.funding}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span className="font-bold">Last update: {company.lastUpdate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span className="font-bold">{company.newsCount} new articles</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-xl border-2 border-black font-bold"
                  >
                    <Bell className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-xl border-2 border-black font-bold"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Add Company Modal */}
      {showAddCompany && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-xl font-black mb-4">ADD COMPANY TO TRACK</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Company Name</label>
                <Input 
                  placeholder="Enter company name..."
                  className="border-2 border-black rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Sector</label>
                <Input 
                  placeholder="e.g., AI, Fintech, SaaS..."
                  className="border-2 border-black rounded-xl"
                />
              </div>
              <div className="flex gap-2">
                <Button 
                  onClick={() => setShowAddCompany(false)}
                  variant="outline"
                  className="flex-1 rounded-xl border-2 border-black font-bold"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={() => setShowAddCompany(false)}
                  className="flex-1 bg-black hover:bg-black/80 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  Add Company
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
} 