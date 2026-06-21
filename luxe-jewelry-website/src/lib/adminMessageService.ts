import { supabase, supabaseAdmin } from './supabase';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
  is_read: boolean;
}

class AdminMessageService {
  // Get all contact messages
  async getAllMessages(): Promise<ContactMessage[]> {
    try {
      const { data, error } = await supabaseAdmin
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching all messages:', error);
        throw error;
      }

      return data || [];
    } catch (error) {
      console.error('Error in getAllMessages:', error);
      throw error;
    }
  }

  // Toggle read/unread status
  async toggleReadStatus(messageId: string, isRead: boolean): Promise<ContactMessage> {
    try {
      const { data, error } = await supabaseAdmin
        .from('contact_messages')
        .update({ is_read: isRead })
        .eq('id', messageId)
        .select()
        .single();

      if (error) {
        console.error('Error updating read status:', error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Error in toggleReadStatus:', error);
      throw error;
    }
  }

  // Delete a message
  async deleteMessage(messageId: string): Promise<void> {
    try {
      const { error } = await supabaseAdmin
        .from('contact_messages')
        .delete()
        .eq('id', messageId);

      if (error) {
        console.error('Error deleting message:', error);
        throw error;
      }
    } catch (error) {
      console.error('Error in deleteMessage:', error);
      throw error;
    }
  }

  // Get message statistics
  async getMessageStats(): Promise<{
    total_messages: number;
    unread_messages: number;
  }> {
    try {
      const { data, error } = await supabaseAdmin
        .from('contact_messages')
        .select('id, is_read');

      if (error) {
        console.error('Error fetching message stats:', error);
        throw error;
      }

      const totalMessages = data?.length || 0;
      const unreadMessages = data?.filter(m => !m.is_read).length || 0;

      return {
        total_messages: totalMessages,
        unread_messages: unreadMessages
      };
    } catch (error) {
      console.error('Error in getMessageStats:', error);
      return {
        total_messages: 0,
        unread_messages: 0
      };
    }
  }
}

export const adminMessageService = new AdminMessageService();
