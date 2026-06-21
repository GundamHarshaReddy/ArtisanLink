import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  MailOpen, 
  Trash2, 
  Calendar, 
  User, 
  Search, 
  Filter, 
  CheckCircle, 
  Clock, 
  RefreshCw,
  MessageSquare
} from 'lucide-react';
import { adminMessageService, ContactMessage } from '../../lib/adminMessageService';
import { Button } from '../ui/Button';

const AdminMessages: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'unread' | 'read'>('all');
  const [stats, setStats] = useState({ total_messages: 0, unread_messages: 0 });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [messagesData, statsData] = await Promise.all([
        adminMessageService.getAllMessages(),
        adminMessageService.getMessageStats()
      ]);
      setMessages(messagesData);
      setStats(statsData);
    } catch (err) {
      console.error('Error loading admin messages:', err);
      setError('Failed to load contact messages. Please verify database setup.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleRead = async (messageId: string, currentReadStatus: boolean) => {
    try {
      await adminMessageService.toggleReadStatus(messageId, !currentReadStatus);
      // Update local state instead of reloading everything for better UX
      setMessages(prev => 
        prev.map(m => m.id === messageId ? { ...m, is_read: !currentReadStatus } : m)
      );
      // Recalculate stats locally
      setStats(prev => ({
        ...prev,
        unread_messages: currentReadStatus ? prev.unread_messages + 1 : prev.unread_messages - 1
      }));
    } catch (err) {
      console.error('Error toggling read status:', err);
      setError('Failed to update read status');
    }
  };

  const handleDeleteMessage = async (messageId: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    try {
      await adminMessageService.deleteMessage(messageId);
      const deletedMessage = messages.find(m => m.id === messageId);
      setMessages(prev => prev.filter(m => m.id !== messageId));
      setStats(prev => ({
        total_messages: prev.total_messages - 1,
        unread_messages: deletedMessage && !deletedMessage.is_read ? prev.unread_messages - 1 : prev.unread_messages
      }));
    } catch (err) {
      console.error('Error deleting message:', err);
      setError('Failed to delete message');
    }
  };

  const filteredMessages = messages.filter(message => {
    const matchesSearch = 
      message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.message.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = 
      filterStatus === 'all' ||
      (filterStatus === 'unread' && !message.is_read) ||
      (filterStatus === 'read' && message.is_read);

    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow p-6">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-16"></div>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow p-6">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-16 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Contact Messages</h1>
          <p className="text-gray-600 mt-2">Manage inquiries and feedback submitted by users</p>
        </div>
        <Button 
          variant="outline" 
          onClick={loadData} 
          className="flex items-center space-x-2"
        >
          <RefreshCw size={16} />
          <span>Refresh</span>
        </Button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <Mail className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Messages</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total_messages}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-orange-500">
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-full">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Unread Queries</p>
              <p className="text-2xl font-bold text-gray-900">{stats.unread_messages}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by sender, email, subject, content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-montserrat"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter size={20} className="text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as 'all' | 'unread' | 'read')}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-montserrat"
            >
              <option value="all">All Messages</option>
              <option value="unread">Unread</option>
              <option value="read">Read</option>
            </select>
          </div>
        </div>
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {filteredMessages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow relative ${
              !msg.is_read ? 'border-l-4 border-l-gold bg-blue-50/10' : ''
            }`}
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  !msg.is_read ? 'bg-gold/20 text-gold' : 'bg-gray-100 text-gray-500'
                }`}>
                  <User size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg flex items-center gap-2">
                    {msg.name}
                    {!msg.is_read && (
                      <span className="inline-block w-2.5 h-2.5 rounded-full bg-gold animate-pulse"></span>
                    )}
                  </h3>
                  <p className="text-sm text-gray-500">{msg.email}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Calendar size={14} />
                <span>{formatDate(msg.created_at)}</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <h4 className="font-semibold text-gray-800 mb-2 font-montserrat">
                Subject: <span className="font-normal text-gray-700">{msg.subject}</span>
              </h4>
              <p className="text-gray-600 whitespace-pre-line font-montserrat text-sm leading-relaxed bg-gray-50 p-4 rounded-lg border">
                {msg.message}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 mt-4 pt-4">
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleToggleRead(msg.id, msg.is_read)}
                  className="flex items-center space-x-1"
                >
                  {msg.is_read ? (
                    <>
                      <Mail size={16} />
                      <span>Mark Unread</span>
                    </>
                  ) : (
                    <>
                      <MailOpen size={16} />
                      <span>Mark Read</span>
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDeleteMessage(msg.id)}
                  className="flex items-center space-x-1 text-red-600 border-red-200 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  <span>Delete</span>
                </Button>
              </div>

              <div>
                {!msg.is_read ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                    <Clock size={12} className="mr-1" />
                    Pending Action
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    <CheckCircle size={12} className="mr-1" />
                    Read
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredMessages.length === 0 && !loading && (
        <div className="text-center py-12 bg-white rounded-lg border shadow-sm mt-6">
          <MessageSquare size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No messages found</h3>
          <p className="text-gray-500">
            {searchTerm || filterStatus !== 'all'
              ? 'Try adjusting your search or status filter'
              : 'No customer messages have been received yet'}
          </p>
        </div>
      )}
    </div>
  );
};

export default AdminMessages;
