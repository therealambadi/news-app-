import { supabase, Notification } from './supabase'
import sgMail from '@sendgrid/mail'

// Configure SendGrid
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)
}

export interface NotificationData {
  user_id: string
  title: string
  message: string
  type: 'funding' | 'acquisition' | 'layoff' | 'trending' | 'product'
  priority: 'high' | 'medium' | 'low'
  metadata?: Record<string, any>
}

export async function createNotification(data: NotificationData): Promise<Notification> {
  const { data: notification, error } = await supabase
    .from('notifications')
    .insert({
      user_id: data.user_id,
      title: data.title,
      message: data.message,
      type: data.type,
      priority: data.priority,
      read: false,
      metadata: data.metadata || {}
    })
    .select()
    .single()

  if (error) {
    console.error('Error creating notification:', error)
    throw error
  }

  return notification
}

export async function getUserNotifications(userId: string, limit: number = 20): Promise<Notification[]> {
  const { data: notifications, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Error fetching notifications:', error)
    return []
  }

  return notifications || []
}

export async function markNotificationAsRead(notificationId: string): Promise<void> {
  const { error } = await supabase
    .from('notifications')
    .update({ read: true })
    .eq('id', notificationId)

  if (error) {
    console.error('Error marking notification as read:', error)
    throw error
  }
}

export async function markAllNotificationsAsRead(userId: string): Promise<void> {
  const { error } = await supabase
    .from('notifications')
    .update({ read: true })
    .eq('user_id', userId)
    .eq('read', false)

  if (error) {
    console.error('Error marking all notifications as read:', error)
    throw error
  }
}

export async function deleteNotification(notificationId: string): Promise<void> {
  const { error } = await supabase
    .from('notifications')
    .delete()
    .eq('id', notificationId)

  if (error) {
    console.error('Error deleting notification:', error)
    throw error
  }
}

// Email notifications
export async function sendEmailNotification(
  to: string,
  subject: string,
  content: string
): Promise<void> {
  if (!process.env.SENDGRID_API_KEY) {
    console.warn('SendGrid API key not configured')
    return
  }

  try {
    const msg = {
      to,
      from: process.env.SENDGRID_FROM_EMAIL || 'noreply@pulsewire.com',
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #000; color: white; padding: 20px; text-align: center;">
            <h1 style="margin: 0; font-size: 24px;">PULSEWIRE</h1>
          </div>
          <div style="padding: 20px; border: 2px solid #000;">
            <h2 style="color: #333; margin-bottom: 15px;">${subject}</h2>
            <div style="line-height: 1.6; color: #666;">
              ${content}
            </div>
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
              <p style="color: #999; font-size: 12px;">
                You're receiving this because you have notifications enabled in PulseWire.
                <br>
                <a href="https://pulsewire.com/settings" style="color: #000;">Manage notifications</a>
              </p>
            </div>
          </div>
        </div>
      `
    }

    await sgMail.send(msg)
  } catch (error) {
    console.error('Error sending email notification:', error)
    throw error
  }
}

// Push notifications (using OneSignal or similar)
export async function sendPushNotification(
  userId: string,
  title: string,
  message: string,
  data?: Record<string, any>
): Promise<void> {
  // This would integrate with OneSignal, Firebase, or similar service
  console.log(`Push notification to ${userId}: ${title} - ${message}`)
}

// Digest notifications
export async function sendDigestNotification(
  userId: string,
  digestContent: string,
  articleCount: number
): Promise<void> {
  const subject = `Your Daily Tech Digest - ${articleCount} stories`
  
  await sendEmailNotification(
    userId, // Assuming userId is email for now
    subject,
    digestContent
  )
}

// Funding alert notifications
export async function sendFundingAlert(
  userId: string,
  companyName: string,
  amount: string,
  round: string
): Promise<void> {
  const notificationData: NotificationData = {
    user_id: userId,
    title: `💰 ${companyName} Raises ${amount}`,
    message: `${companyName} has secured ${amount} in ${round} funding round.`,
    type: 'funding',
    priority: 'high'
  }

  await createNotification(notificationData)
}

// Trending topic notifications
export async function sendTrendingAlert(
  userId: string,
  topic: string,
  engagement: number
): Promise<void> {
  const notificationData: NotificationData = {
    user_id: userId,
    title: `🔥 ${topic} is Trending`,
    message: `${topic} has gained ${engagement} engagements and is trending across tech news.`,
    type: 'trending',
    priority: 'medium'
  }

  await createNotification(notificationData)
}

// Company update notifications
export async function sendCompanyUpdate(
  userId: string,
  companyName: string,
  updateType: 'acquisition' | 'layoff' | 'product',
  details: string
): Promise<void> {
  const notificationData: NotificationData = {
    user_id: userId,
    title: `${companyName} Update`,
    message: details,
    type: updateType,
    priority: 'medium'
  }

  await createNotification(notificationData)
} 