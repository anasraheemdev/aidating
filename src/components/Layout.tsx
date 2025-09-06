import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  User, 
  MessageCircle, 
  Users, 
  Heart, 
  Search,
  Home as HomeIcon,
  X,
  MapPin,
  Verified,
  UserPlus,
  Info
} from 'lucide-react';
import { Profile } from '../types';
import { getProfileById } from '../data/mockData';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: 'home' | 'messages' | 'followers' | 'likes' | 'search' | 'profile';
  onNavigate: (page: 'home' | 'messages' | 'followers' | 'likes' | 'search' | 'profile') => void;
  selectedProfile?: Profile | null;
  onCloseProfile: () => void;
}

export default function Layout({ 
  children, 
  currentPage, 
  onNavigate, 
  selectedProfile, 
  onCloseProfile 
}: LayoutProps) {
  const [unreadMessages] = useState(2);
  const [newLikes] = useState(5);

  const navigationItems = [
    { id: 'profile' as const, icon: User, label: 'Profile' },
    { id: 'messages' as const, icon: MessageCircle, label: 'Messages', badge: unreadMessages },
    { id: 'home' as const, icon: HomeIcon, label: 'Discover' },
    { id: 'likes' as const, icon: Heart, label: 'Likes', badge: newLikes },
    { id: 'search' as const, icon: Search, label: 'Search' },
  ];

  const renderProfileModal = () => {
    if (!selectedProfile) return null;

    return (
      <Dialog open={!!selectedProfile} onOpenChange={onCloseProfile}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{selectedProfile.name}'s Profile</span>
              <Button variant="ghost" size="sm" onClick={onCloseProfile}>
                <X className="w-4 h-4" />
              </Button>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Photo Carousel */}
            <div className="relative">
              <img
                src={selectedProfile.photos[0]}
                alt={selectedProfile.name}
                className="w-full h-64 object-cover rounded-lg"
              />
              <div className="absolute bottom-2 left-2 right-2">
                <div className="flex gap-1">
                  {selectedProfile.photos.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1 flex-1 rounded ${
                        index === 0 ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Basic Info */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold">{selectedProfile.name}, {selectedProfile.age}</h3>
                  {selectedProfile.isVerified && (
                    <Verified className="w-5 h-5 text-blue-500" />
                  )}
                </div>
                <Button
                  size="sm"
                  variant={selectedProfile.isFollowing ? "default" : "outline"}
                  className="flex items-center gap-1"
                >
                  <UserPlus className="w-4 h-4" />
                  {selectedProfile.isFollowing ? 'Following' : 'Follow'}
                </Button>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>2.3 km away</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{selectedProfile.followerCount} followers</span>
                </div>
              </div>

              <p className="text-sm">{selectedProfile.shortBio}</p>
            </div>

            {/* Details */}
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">About</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Occupation:</span>
                    <p>{selectedProfile.occupation}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Education:</span>
                    <p className="capitalize">{selectedProfile.education.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Height:</span>
                    <p>{selectedProfile.height} cm</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Languages:</span>
                    <p>{selectedProfile.languages.join(', ')}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProfile.interests.map(interest => (
                    <Badge key={interest} variant="secondary" className="text-xs">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Lifestyle</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Smoking:</span>
                    <p className="capitalize">{selectedProfile.smokingStatus}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Drinking:</span>
                    <p className="capitalize">{selectedProfile.alcoholUse}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Diet:</span>
                    <p className="capitalize">{selectedProfile.dietaryHabits.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Pets:</span>
                    <p>{selectedProfile.hasPets ? 'Has pets' : 'No pets'}</p>
                  </div>
                </div>
              </div>

              {/* AI Avatar */}
              {selectedProfile.aiAvatar && (
                <div>
                  <h4 className="font-medium mb-2">AI Avatar Match</h4>
                  <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={selectedProfile.aiAvatar.imageUrl} />
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm">85% compatibility with your ideal match</p>
                      <p className="text-xs text-muted-foreground">Based on AI avatar similarity</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4 border-t">
              <Button variant="outline" className="flex-1">
                <X className="w-4 h-4 mr-2" />
                Pass
              </Button>
              <Button className="flex-1 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600">
                <Heart className="w-4 h-4 mr-2" />
                Like
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <div className="pb-16">
        {children}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t z-50">
        <div className="flex items-center justify-around py-2 max-w-md mx-auto">
          {navigationItems.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                className={`flex flex-col items-center gap-1 h-auto py-2 px-3 relative ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
                onClick={() => onNavigate(item.id)}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'fill-current' : ''}`} />
                <span className="text-xs">{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-1 -right-1 w-5 h-5 text-xs flex items-center justify-center p-0"
                  >
                    {item.badge > 9 ? '9+' : item.badge}
                  </Badge>
                )}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Profile Modal */}
      {renderProfileModal()}
    </div>
  );
}