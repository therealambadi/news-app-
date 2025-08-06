"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  ArrowLeft,
  User,
  Bell,
  Mail,
  Shield,
  CreditCard,
  Zap,
  TrendingUp,
  Bookmark,
  Target,
  Calendar,
  Settings as SettingsIcon,
  Plus,
  X,
  DollarSign
} from "lucide-react"
import { useUserInterests } from "@/hooks/use-user-interests"
import { useTrackedCompanies } from "@/hooks/use-tracked-companies"

// For demo, use a hardcoded userId. In production, get from auth/session.
const userId = "demo-user-123"

export default function Settings() {
  const [showAddInterest, setShowAddInterest] = useState(false)
  const [newInterest, setNewInterest] = useState("")

  // Interests
  const { data: interests, isLoading: interestsLoading, error: interestsError, updateInterests, isUpdating } = useUserInterests(userId)

  // Tracked Companies
  const { data: trackedCompanies, isLoading: companiesLoading, error: companiesError } = useTrackedCompanies(userId)

  // Toggle interest active state (update backend)
  const handleToggleInterest = async (name: string) => {
    if (!interests) return
    const updated = interests.map((i: any) => i.name === name ? { ...i, active: !i.active } : i)
    await updateInterests(updated)
  }

  // Add new interest (update backend)
  const handleAddInterest = async () => {
    if (!newInterest.trim() || !interests) return
    const updated = [...interests, { name: newInterest, category: "Custom", active: true }]
    await updateInterests(updated)
    setNewInterest("")
    setShowAddInterest(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-2 sm:p-4 md:p-8">
      <div className="w-full max-w-4xl mx-auto">
        {/* Back Button */}
        <div className="mb-4">
          <Link href="/">
            <Button variant="outline" className="rounded-xl border-2 border-black font-bold">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Feed
            </Button>
          </Link>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <SettingsIcon className="h-8 w-8" />
          <h1 className="text-3xl font-black">SETTINGS</h1>
        </div>

        <Tabs defaultValue="preferences" className="w-full">
          <TabsList className="w-full bg-white/50 border-2 border-black rounded-xl p-1 mb-6">
            <TabsTrigger value="preferences" className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold">
              <Zap className="h-4 w-4 mr-2" />
              Preferences
            </TabsTrigger>
            <TabsTrigger value="notifications" className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="digest" className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold">
              <Mail className="h-4 w-4 mr-2" />
              Digest
            </TabsTrigger>
            <TabsTrigger value="account" className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold">
              <User className="h-4 w-4 mr-2" />
              Account
            </TabsTrigger>
          </TabsList>

          <TabsContent value="preferences">
            <div className="grid gap-6">
              {/* Interests */}
              <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-black">INTERESTS & TOPICS</h3>
                  <Button onClick={() => setShowAddInterest(true)} className="bg-black hover:bg-black/80 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Interest
                  </Button>
                </div>
                {/* Loading/Error State */}
                {interestsLoading || isUpdating ? (
                  <div className="text-center text-gray-500 py-4">Loading interests...</div>
                ) : interestsError ? (
                  <div className="text-center text-red-500 py-4">Failed to load interests.</div>
                ) : interests && interests.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {interests.map((interest: any, idx: number) => (
                      <div key={interest.name + idx} className="flex items-center justify-between p-3 border-2 border-black rounded-xl">
                        <div>
                          <h4 className="font-bold">{interest.name}</h4>
                          <Badge variant="outline" className="border-2 border-black font-bold text-xs">
                            {interest.category}
                          </Badge>
                        </div>
                        <Switch checked={!!interest.active} onCheckedChange={() => handleToggleInterest(interest.name)} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-4">No interests found.</div>
                )}
              </Card>
  }

  

  }

  









    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-2 sm:p-4 md:p-8">
      <div className="w-full max-w-4xl mx-auto">
        {/* Back Button */}
        <div className="mb-4">
          <Link href="/">
            <Button variant="outline" className="rounded-xl border-2 border-black font-bold">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Feed
            </Button>
          </Link>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <SettingsIcon className="h-8 w-8" />
          <h1 className="text-3xl font-black">SETTINGS</h1>
        </div>

        <Tabs defaultValue="preferences" className="w-full">
          <TabsList className="w-full bg-white/50 border-2 border-black rounded-xl p-1 mb-6">
            <TabsTrigger
              value="preferences"
              className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
            >
              <Zap className="h-4 w-4 mr-2" />
              Preferences
            </TabsTrigger>
            <TabsTrigger
              value="notifications"
              className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
            >
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </TabsTrigger>
            <TabsTrigger
              value="digest"
              className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
            >
              <Mail className="h-4 w-4 mr-2" />
              Digest
            </TabsTrigger>
            <TabsTrigger
              value="account"
              className="rounded-lg data-[state=active]:bg-black data-[state=active]:text-white font-bold"
            >
              <User className="h-4 w-4 mr-2" />
              Account
            </TabsTrigger>
          </TabsList>

          <TabsContent value="preferences">
            <div className="grid gap-6">
              {/* Interests */}
              <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-black">INTERESTS & TOPICS</h3>
                  <Button 
                    onClick={() => setShowAddInterest(true)}
                    className="bg-black hover:bg-black/80 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {interests.map((interest: any, idx: number) => (
                    <div key={interest.name + idx} className="flex items-center justify-between p-3 border-2 border-black rounded-xl">
                      <div>
                        <h4 className="font-bold">{interest.name}</h4>
                        <Badge variant="outline" className="border-2 border-black font-bold text-xs">
                          {interest.category}
                        </Badge>
                      </div>
                      <Switch checked={!!interest.active} onCheckedChange={() => handleToggleInterest(interest.name)} />
                    </div>
                  ))}
                </div>
              </Card>

              {/* Tracked Companies */}
              <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-xl font-black mb-4">TRACKED COMPANIES</h3>
                {/* Loading/Error State */}
                {companiesLoading ? (
                  <div className="text-center text-gray-500 py-4">Loading tracked companies...</div>
                ) : companiesError ? (
                  <div className="text-center text-red-500 py-4">Failed to load tracked companies.</div>
                ) : trackedCompanies && trackedCompanies.length > 0 ? (
                  <div className="space-y-3">
                    {trackedCompanies.map((company: any, idx: number) => (
                      <div key={company.id || company.name + idx} className="flex items-center justify-between p-3 border-2 border-black rounded-xl">
                        <div className="flex items-center gap-3">
                          <Target className="h-5 w-5" />
                          <div>
                            <h4 className="font-bold">{company.name}</h4>
                            <Badge variant="outline" className="border-2 border-black font-bold text-xs">
                              {company.sector}
                            </Badge>
                          </div>
                        </div>
                        {/* TODO: Implement remove tracked company API and hook */}
                        <Button
                          variant="outline"
                          size="icon"
                          disabled
                          className="rounded-xl border-2 border-black font-bold opacity-50 cursor-not-allowed"
                          title="Removal coming soon"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-4">No tracked companies found.</div>
                )}
              </Card>

              {/* Add Interest Modal */}
              {showAddInterest && (
                <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
                  <div className="bg-white rounded-xl p-6 border-4 border-black shadow-lg w-full max-w-md">
                    <h4 className="font-bold mb-2">Add New Interest</h4>
                    <Input
                      value={newInterest}
                      onChange={e => setNewInterest(e.target.value)}
                      placeholder="Interest name"
                      className="mb-4"
                      autoFocus
                    />
                    <div className="flex gap-2 justify-end">
                      <Button variant="outline" onClick={() => setShowAddInterest(false)} className="border-2 border-black">Cancel</Button>
                      <Button onClick={handleAddInterest} className="bg-black text-white border-2 border-black font-bold" disabled={!newInterest.trim() || isUpdating}>Add</Button>
                    </div>
                  </div>
                </div>
              )}
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="notifications">
            <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-xl font-black mb-4">NOTIFICATION SETTINGS</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-5 w-5 text-red-500" />
                    <div>
                      <Label className="font-bold">Trending alerts</Label>
                      <p className="text-sm text-gray-600">Get notified when topics you follow go viral</p>
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-5 w-5 text-green-500" />
                    <div>
                      <Label className="font-bold">Funding rounds</Label>
                      <p className="text-sm text-gray-600">Notifications for major funding announcements</p>
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-blue-500" />
                    <div>
                      <Label className="font-bold">Company updates</Label>
                      <p className="text-sm text-gray-600">Updates from your tracked companies</p>
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bookmark className="h-5 w-5 text-purple-500" />
                    <div>
                      <Label className="font-bold">Saved article alerts</Label>
                      <p className="text-sm text-gray-600">When saved articles get updated</p>
                    </div>
                  </div>
                  <Switch />
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="digest">
            <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-xl font-black mb-4">DIGEST SETTINGS</h3>
              <div className="grid gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="font-bold mb-2 block">Frequency</Label>
                    <Select defaultValue="daily">
                      <SelectTrigger className="border-2 border-black rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="font-bold mb-2 block">Delivery Time</Label>
                    <Select defaultValue="9am">
                      <SelectTrigger className="border-2 border-black rounded-xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="6am">6:00 AM</SelectItem>
                        <SelectItem value="9am">9:00 AM</SelectItem>
                        <SelectItem value="12pm">12:00 PM</SelectItem>
                        <SelectItem value="6pm">6:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="h-5 w-5 text-red-500" />
                      <Label className="font-bold">Include trending topics</Label>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bookmark className="h-5 w-5 text-blue-500" />
                      <Label className="font-bold">Include saved articles</Label>
                    </div>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Target className="h-5 w-5 text-green-500" />
                      <Label className="font-bold">Include tracked companies</Label>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="account">
            <div className="grid gap-6">
              <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-xl font-black mb-4">ACCOUNT INFORMATION</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="font-bold mb-2 block">Email</Label>
                    <Input 
                      defaultValue="user@example.com"
                      className="border-2 border-black rounded-xl"
                    />
                  </div>
                  <div>
                    <Label className="font-bold mb-2 block">Name</Label>
                    <Input 
                      defaultValue="John Doe"
                      className="border-2 border-black rounded-xl"
                    />
                  </div>
                </div>
                <Button className="mt-4 bg-black hover:bg-black/80 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  Update Profile
                </Button>
              </Card>

              <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-xl font-black mb-4">SUBSCRIPTION</h3>
                <div className="flex items-center justify-between p-4 border-2 border-black rounded-xl">
                  <div>
                    <h4 className="font-black">Pro Plan</h4>
                    <p className="text-sm text-gray-600">$9.99/month</p>
                  </div>
                  <Button variant="outline" className="rounded-xl border-2 border-black font-bold">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Manage Billing
                  </Button>
                </div>
              </Card>

              <Card className="border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="text-xl font-black mb-4">SECURITY</h3>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start rounded-xl border-2 border-black font-bold">
                    <Shield className="h-4 w-4 mr-2" />
                    Change Password
                  </Button>
                  <Button variant="outline" className="w-full justify-start rounded-xl border-2 border-black font-bold">
                    <User className="h-4 w-4 mr-2" />
                    Two-Factor Authentication
                  </Button>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Add Interest Modal */}
        {showAddInterest && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="w-full max-w-md border-4 border-black rounded-xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-xl font-black mb-4">ADD INTEREST</h3>
              <div className="space-y-4">
                <div>
                  <Label className="font-bold mb-2 block">Interest Name</Label>
                  <Input 
                    value={newInterest}
                    onChange={(e) => setNewInterest(e.target.value)}
                    placeholder="e.g., Cybersecurity, AI Ethics..."
                    className="border-2 border-black rounded-xl"
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    onClick={() => setShowAddInterest(false)}
                    variant="outline"
                    className="flex-1 rounded-xl border-2 border-black font-bold"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={addInterest}
                    className="flex-1 bg-black hover:bg-black/80 text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                  >
                    Add Interest
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
} 