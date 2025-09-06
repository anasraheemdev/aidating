import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  ArrowLeft, 
  Send, 
  Phone, 
  Video, 
  MoreVertical,
  Smile,
  Paperclip,
  Camera,
  Mic,
  Heart,
  Shield,
  AlertTriangle
} from 'lucide-react';
import { chats, getProfileById } from '../data/mockData';
import { Chat as ChatType, Message } from '../types';

interface ChatProps {
  selectedChatId?: string;
  onBack: () => void;
}

export default function Chat({ selectedChatId, onBack }: ChatProps) {
  const [selectedChat, setSelectedChat] = useState<ChatType | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedChatId) {
      const chat = chats.find(c => c.id === selectedChatId);
      setSelectedChat(chat || null);
      setMessages(chat?.messages || []);
    } else {
      setSelectedChat(null);
      setMessages([]);
    }
  }, [selectedChatId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChat) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: 'current-user',
      content: newMessage,
      timestamp: new Date(),
      type: 'text',
      isRead: true
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Simulate response after 1-2 seconds
    setTimeout(() => {
      const responses = [
        "That sounds amazing! 😊",
        "I'd love to hear more about that",
        "Haha, you're so funny!",
        "What do you think about meeting up sometime?",
        "I'm really enjoying our conversation",
        "Tell me more! 🤔"
      ];
      
      const response: Message = {
        id: (Date.now() + 1).toString(),
        senderId: selectedChat.userId,
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
        type: 'text',
        isRead: false
      };

      setMessages(prev => [...prev, response]);
    }, Math.random() * 2000 + 1000);
  };

  const handleChatSelect = (chat: ChatType) => {
    setSelectedChat(chat);
    setMessages(chat.messages);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  const formatLastSeen = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Active now';
    if (diffInMinutes < 60) return `Active ${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `Active ${Math.floor(diffInMinutes / 60)}h ago`;
    return `Active ${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  // Chat List View
  if (!selectedChat) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b p-4">
          <div className="flex items-center justify-between max-w-md mx-auto">
            <h1 className="font-bold text-lg">Messages</h1>
            <Badge variant="secondary">{chats.length}</Badge>
          </div>
        </div>

        {/* Chat List */}
        <div className="max-w-md mx-auto">
          <ScrollArea className="h-[calc(100vh-140px)]">
            <div className="p-4 space-y-2">
              {chats.map(chat => {
                const profile = getProfileById(chat.userId);
                const lastMessage = chat.messages[chat.messages.length - 1];
                const unreadCount = chat.messages.filter(m => !m.isRead && m.senderId !== 'current-user').length;

                return (
                  <div
                    key={chat.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/60 transition-colors cursor-pointer"
                    onClick={() => handleChatSelect(chat)}
                  >
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={profile?.photos[0]} />
                        <AvatarFallback>{profile?.name[0]}</AvatarFallback>
                      </Avatar>
                      {chat.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium truncate">{profile?.name}</h3>
                        <span className="text-xs text-muted-foreground">
                          {formatTime(lastMessage.timestamp)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground truncate">
                          {lastMessage.senderId === 'current-user' ? 'You: ' : ''}
                          {lastMessage.content}
                        </p>
                        {unreadCount > 0 && (
                          <Badge variant="destructive" className="ml-2 w-5 h-5 text-xs flex items-center justify-center p-0">
                            {unreadCount > 9 ? '9+' : unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </div>
      </div>
    );
  }

  // Individual Chat View
  const profile = getProfileById(selectedChat.userId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex flex-col">
      {/* Chat Header */}
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b">
        <div className="flex items-center justify-between p-4 max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="relative">
              <Avatar className="w-10 h-10">
                <AvatarImage src={profile?.photos[0]} />
                <AvatarFallback>{profile?.name[0]}</AvatarFallback>
              </Avatar>
              {selectedChat.isOnline && (
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
              )}
            </div>
            <div>
              <h2 className="font-medium">{profile?.name}</h2>
              <p className="text-xs text-muted-foreground">
                {selectedChat.isOnline ? 'Active now' : formatLastSeen(selectedChat.lastSeen)}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Phone className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Video className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Privacy Notice */}
      {selectedChat.privacyLevel === 'high' && (
        <div className="max-w-md mx-auto p-4">
          <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm">
            <Shield className="w-4 h-4 text-blue-600" />
            <span className="text-blue-800">
              This conversation is protected by end-to-end encryption
            </span>
          </div>
        </div>
      )}

      {/* Messages */}
      <ScrollArea className="flex-1 max-w-md mx-auto w-full">
        <div className="p-4 space-y-4">
          {messages.map(message => {
            const isCurrentUser = message.senderId === 'current-user';
            
            return (
              <div
                key={message.id}
                className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] ${isCurrentUser ? 'order-2' : 'order-1'}`}>
                  {!isCurrentUser && (
                    <Avatar className="w-6 h-6 mb-1">
                      <AvatarImage src={profile?.photos[0]} />
                      <AvatarFallback>{profile?.name[0]}</AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={`p-3 rounded-2xl ${
                      isCurrentUser
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                        : 'bg-white border'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                  <p className={`text-xs text-muted-foreground mt-1 ${
                    isCurrentUser ? 'text-right' : 'text-left'
                  }`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Message Input */}
      <div className="sticky bottom-0 bg-white/90 backdrop-blur-sm border-t p-4">
        <div className="max-w-md mx-auto">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Button type="button" variant="ghost" size="sm">
                <Paperclip className="w-4 h-4" />
              </Button>
              <Button type="button" variant="ghost" size="sm">
                <Camera className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex-1 relative">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 -translate-y-1/2"
              >
                <Smile className="w-4 h-4" />
              </Button>
            </div>
            
            {newMessage.trim() ? (
              <Button type="submit" size="sm" className="bg-gradient-to-r from-pink-500 to-purple-600">
                <Send className="w-4 h-4" />
              </Button>
            ) : (
              <Button type="button" variant="ghost" size="sm">
                <Mic className="w-4 h-4" />
              </Button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}