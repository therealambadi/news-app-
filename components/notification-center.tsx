'use client'

import { useState } from 'react'
import { 
  Bell, 
  X, 
  ExternalLink, 
  TrendingUp, 
  DollarSign, 
  Building2,
  Users,
  Package
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface NotificationCenterProps {
  onClose: () => void
  userId: string
}

// Removed mockNotifications. Now using live data from Supabase.
import { useNotifications } from "@/hooks/use-notifications"

export default function NotificationCenter({ onClose, userId }: NotificationCenterProps) {
  const [activeTab, setActiveTab] = useState('all')
  const { data: notifications, isLoading, error, refetch } = useNotifications(userId)

  // Mark as read logic (demo: only client, for prod: PATCH API)
  const [readIds, setReadIds] = useState<Set<number>>(new Set())
  const markAsRead = (id: number) => setReadIds((prev: Set<number>) => new Set(prev).add(id))
  const markAllAsRead = () => setReadIds(new Set((notifications || []).map((n: any) => n.id)))

  const filteredNotifications = (notifications || []).filter((notification: any) => {
    const isRead = readIds.has(notification.id) || notification.read
    if (activeTab === 'all') return true
    if (activeTab === 'unread') return !isRead
    return notification.type === activeTab
  })

  const unreadCount = (notifications || []).filter((n: any) => !readIds.has(n.id) && !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'funding':
        return <DollarSign className="h-4 w-4 text-green-500" />
      case 'acquisition':
        return <Building2 className="h-4 w-4 text-blue-500" />
      case 'trending':
        return <TrendingUp className="h-4 w-4 text-orange-500" />
      case 'product':
        return <Package className="h-4 w-4 text-purple-500" />
      default:
        return <Bell className="h-4 w-4 text-gray-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500'
      case 'medium':
        return 'bg-yellow-500'
      case 'low':
        return 'bg-green-500'
      default:
        return 'bg-gray-500'
    }
  }

  // Removed old markAsRead and markAllAsRead. Now handled by useState<Set<number>> logic above.
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white border-4 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full max-w-md max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="border-b-4 border-black p-4 bg-white/40 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              <h2 className="text-xl font-black">NOTIFICATIONS</h2>
              {unreadCount > 0 && (
                <Badge className="bg-red-500 text-white text-xs">
                  {unreadCount}
                </Badge>
              )}
            </div>
            <Button
              variant="outline"
              size="icon"
              className="rounded-xl border-2 border-black"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full bg-white/50 border-2 border-black rounded-xl p-1 mb-4">
              <TabsTrigger value="all" className="font-bold">All</TabsTrigger>
              <TabsTrigger value="unread" className="font-bold">Unread</TabsTrigger>
              <TabsTrigger value="funding" className="font-bold">Funding</TabsTrigger>
              <TabsTrigger value="acquisition" className="font-bold">Acquisitions</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-3">
              {filteredNotifications.length > 0 ? (
                <>
                  {filteredNotifications.map((notification: any) => (
                    <div
                      key={notification.id}
                      className={`p-3 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 ${
                        notification.read ? 'bg-white/50' : 'bg-yellow-50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-sm">{notification.title}</h3>
                            <div className={`w-2 h-2 rounded-full ${getPriorityColor(notification.priority)}`}></div>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">{notification.message}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs">
                              <span className="font-bold">{notification.company}</span>
                              <span className="text-gray-500">•</span>
                              <span className="text-gray-500">{notification.timestamp}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-6 px-2 text-xs rounded-lg border-2 border-black"
                                onClick={() => markAsRead(notification.id)}
                              >
                                Mark Read
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-6 px-2 text-xs rounded-lg border-2 border-black"
                              >
                                <ExternalLink className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {activeTab === 'unread' && unreadCount > 0 && (
                    <Button
                      onClick={markAllAsRead}
                      className="w-full bg-black text-white rounded-xl border-2 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                    >
                      Mark All as Read
                    </Button>
                  )}
                </>
              ) : (
                <div className="text-center py-8">
                  <Bell className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-bold mb-2">No notifications</h3>
                  <p className="text-gray-600">You're all caught up!</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
} 