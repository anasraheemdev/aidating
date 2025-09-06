import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  X, 
  MapPin, 
  Briefcase, 
  GraduationCap,
  Users,
  Verified,
  Sparkles,
  Filter,
  Zap,
  Star
} from 'lucide-react';
import { profiles } from '../data/mockData';
import { Profile } from '../types';

interface HomeProps {
  onProfileClick: (profile: Profile) => void;
}

export default function Home({ onProfileClick }: HomeProps) {
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0);
  const [likedProfiles, setLikedProfiles] = useState<string[]>([]);
  const [passedProfiles, setPassedProfiles] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  // Filter out profiles that have been liked or passed
  const availableProfiles = profiles.filter(profile => 
    !likedProfiles.includes(profile.id) && !passedProfiles.includes(profile.id)
  );

  // Sort profiles by compatibility score and verification status
  const sortedProfiles = [...availableProfiles].sort((a, b) => {
    if (a.isVerified && !b.isVerified) return -1;
    if (!a.isVerified && b.isVerified) return 1;
    return (b.compatibilityScore || 0) - (a.compatibilityScore || 0);
  });

  const currentProfile = sortedProfiles[currentProfileIndex];

  useEffect(() => {
    if (currentProfileIndex >= sortedProfiles.length && sortedProfiles.length > 0) {
      setCurrentProfileIndex(0);
    }
  }, [currentProfileIndex, sortedProfiles.length]);

  const handleLike = () => {
    if (!currentProfile || isAnimating) return;
    
    setIsAnimating(true);
    setLikedProfiles(prev => [...prev, currentProfile.id]);
    
    setTimeout(() => {
      setCurrentProfileIndex(prev => prev + 1);
      setIsAnimating(false);
    }, 300);

    // Simulate match notification
    if (Math.random() > 0.7) {
      setTimeout(() => {
        alert(`🎉 It's a match with ${currentProfile.name}! Start chatting now.`);
      }, 500);
    }
  };

  const handlePass = () => {
    if (!currentProfile || isAnimating) return;
    
    setIsAnimating(true);
    setPassedProfiles(prev => [...prev, currentProfile.id]);
    
    setTimeout(() => {
      setCurrentProfileIndex(prev => prev + 1);
      setIsAnimating(false);
    }, 300);
  };

  const calculateDistance = () => {
    return Math.floor(Math.random() * 20) + 1; // Random distance 1-20km
  };

  if (!currentProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold">No more profiles!</h2>
          <p className="text-muted-foreground max-w-sm">
            You've seen all available profiles. Check back later for new matches or expand your search criteria.
          </p>
          <Button 
            onClick={() => {
              setLikedProfiles([]);
              setPassedProfiles([]);
              setCurrentProfileIndex(0);
            }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
          >
            <Zap className="w-4 h-4 mr-2" />
            Reset Deck
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b p-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <h1 className="font-bold text-lg">Discover</h1>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {sortedProfiles.length} profiles
            </Badge>
            <Button variant="ghost" size="sm">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Profile Card */}
      <div className="max-w-md mx-auto p-4">
        <Card 
          className={`relative overflow-hidden transition-all duration-300 ${
            isAnimating ? 'scale-95 opacity-50' : 'scale-100 opacity-100'
          }`}
        >
          <CardContent className="p-0">
            {/* Main Photo */}
            <div className="relative h-96 cursor-pointer" onClick={() => onProfileClick(currentProfile)}>
              <img
                src={currentProfile.photos[0]}
                alt={currentProfile.name}
                className="w-full h-full object-cover"
              />
              
              {/* Photo Indicators */}
              <div className="absolute top-4 left-4 right-4">
                <div className="flex gap-1">
                  {currentProfile.photos.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1 flex-1 rounded ${
                        index === 0 ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Verification Badge */}
              {currentProfile.isVerified && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-blue-500 hover:bg-blue-600">
                    <Verified className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                </div>
              )}

              {/* Compatibility Score */}
              {currentProfile.compatibilityScore && (
                <div className="absolute top-16 right-4">
                  <Badge className="bg-green-500 hover:bg-green-600">
                    <Star className="w-3 h-3 mr-1" />
                    {currentProfile.compatibilityScore}% match
                  </Badge>
                </div>
              )}

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Profile Info Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="flex items-end justify-between">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">
                      {currentProfile.name}, {currentProfile.age}
                    </h2>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{calculateDistance()}km away</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3" />
                        <span>{currentProfile.occupation}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* AI Avatar */}
                  {currentProfile.aiAvatar && (
                    <div className="text-center">
                      <Avatar className="w-12 h-12 border-2 border-white/50">
                        <AvatarImage src={currentProfile.aiAvatar.imageUrl} />
                        <AvatarFallback>AI</AvatarFallback>
                      </Avatar>
                      <div className="text-xs mt-1 opacity-80">AI Match</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="p-4 space-y-4">
              <p className="text-sm text-muted-foreground">{currentProfile.shortBio}</p>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-muted-foreground" />
                  <span className="capitalize">{currentProfile.education.replace('_', ' ')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span>{currentProfile.followerCount} followers</span>
                </div>
              </div>

              {/* Interests */}
              <div>
                <h4 className="font-medium mb-2 text-sm">Interests</h4>
                <div className="flex flex-wrap gap-1">
                  {currentProfile.interests.slice(0, 6).map(interest => (
                    <Badge key={interest} variant="secondary" className="text-xs">
                      {interest}
                    </Badge>
                  ))}
                  {currentProfile.interests.length > 6 && (
                    <Badge variant="outline" className="text-xs">
                      +{currentProfile.interests.length - 6} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* AI Compatibility */}
              {currentProfile.aiAvatar && (
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                    <span className="font-medium text-sm">AI Compatibility</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Based on visual similarity and shared interests, you have a {currentProfile.compatibilityScore || 85}% compatibility match.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-6 mt-6">
          <Button
            onClick={handlePass}
            disabled={isAnimating}
            size="lg"
            variant="outline"
            className="w-14 h-14 rounded-full border-2 hover:border-red-300 hover:bg-red-50"
          >
            <X className="w-6 h-6 text-red-500" />
          </Button>
          
          <Button
            onClick={() => onProfileClick(currentProfile)}
            disabled={isAnimating}
            size="lg"
            variant="outline"
            className="w-12 h-12 rounded-full border-2 hover:border-blue-300 hover:bg-blue-50"
          >
            <Sparkles className="w-5 h-5 text-blue-500" />
          </Button>
          
          <Button
            onClick={handleLike}
            disabled={isAnimating}
            size="lg"
            className="w-14 h-14 rounded-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 border-0"
          >
            <Heart className="w-6 h-6 text-white" />
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center justify-center gap-8 mt-6 text-center">
          <div>
            <div className="font-bold text-lg text-green-600">{likedProfiles.length}</div>
            <div className="text-xs text-muted-foreground">Likes</div>
          </div>
          <div>
            <div className="font-bold text-lg text-purple-600">
              {Math.floor((likedProfiles.length / (likedProfiles.length + passedProfiles.length)) * 100) || 0}%
            </div>
            <div className="text-xs text-muted-foreground">Match Rate</div>
          </div>
          <div>
            <div className="font-bold text-lg text-blue-600">{passedProfiles.length}</div>
            <div className="text-xs text-muted-foreground">Passed</div>
          </div>
        </div>
      </div>
    </div>
  );
}