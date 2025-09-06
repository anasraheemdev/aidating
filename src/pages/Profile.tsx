import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Edit, 
  Camera, 
  Verified, 
  Users, 
  Heart, 
  Settings, 
  Sparkles,
  MapPin,
  Briefcase,
  GraduationCap
} from 'lucide-react';
import { currentUserProfile } from '../data/mockData';

interface ProfileProps {
  onEditProfile: () => void;
}

export default function Profile({ onEditProfile }: ProfileProps) {
  const [profile] = useState(currentUserProfile);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editedProfile, setEditedProfile] = useState(profile);

  const handleSaveProfile = () => {
    // In a real app, this would update the profile via API
    setIsEditDialogOpen(false);
    alert('Profile updated successfully!');
  };

  const handleRegenerateAvatar = () => {
    alert('AI Avatar regeneration would happen here. This would call the AI service to create a new avatar.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b p-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <h1 className="font-bold text-lg">Profile</h1>
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={profile.photos[0]} />
                  <AvatarFallback>{profile.name[0]}</AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0"
                >
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
              
              <div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <h2 className="text-xl font-bold">{profile.name}, {profile.age}</h2>
                  {profile.isVerified && (
                    <Verified className="w-5 h-5 text-blue-500" />
                  )}
                </div>
                <p className="text-muted-foreground">{profile.shortBio}</p>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                  <div className="font-bold text-lg">{profile.followerCount}</div>
                  <div className="text-muted-foreground">Followers</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg">12</div>
                  <div className="text-muted-foreground">Matches</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg">89%</div>
                  <div className="text-muted-foreground">Match Rate</div>
                </div>
              </div>

              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        value={editedProfile.name}
                        onChange={(e) => setEditedProfile(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={editedProfile.shortBio}
                        onChange={(e) => setEditedProfile(prev => ({ ...prev, shortBio: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="occupation">Occupation</Label>
                      <Input
                        id="occupation"
                        value={editedProfile.occupation}
                        onChange={(e) => setEditedProfile(prev => ({ ...prev, occupation: e.target.value }))}
                      />
                    </div>
                    <Button onClick={handleSaveProfile} className="w-full">
                      Save Changes
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* AI Avatar Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-500" />
              AI Avatar
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={profile.aiAvatar?.imageUrl} />
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">
                  Your AI avatar helps match you with compatible profiles based on visual similarity.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={handleRegenerateAvatar}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Regenerate Avatar
            </Button>
          </CardContent>
        </Card>

        {/* Profile Details */}
        <Card>
          <CardHeader>
            <CardTitle>About Me</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{profile.location.city}</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{profile.occupation}</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm capitalize">{profile.education.replace('_', ' ')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{profile.followerCount} followers</span>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">Interests</h4>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map(interest => (
                  <Badge key={interest} variant="secondary">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">Looking For</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Age: 25-35</p>
                <p>Distance: Within 50km</p>
                <p>Interests: Travel, Art, Music</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Photos */}
        <Card>
          <CardHeader>
            <CardTitle>Photos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              {profile.photos.map((photo, index) => (
                <div key={index} className="aspect-square relative">
                  <img
                    src={photo}
                    alt={`Photo ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg"
                  />
                  {index === 0 && (
                    <Badge className="absolute top-1 left-1 text-xs">Primary</Badge>
                  )}
                </div>
              ))}
              <div className="aspect-square border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center cursor-pointer hover:border-primary/50 transition-colors">
                <div className="text-center">
                  <Camera className="w-6 h-6 mx-auto mb-1 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Add Photo</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Verification Status */}
        <Card>
          <CardHeader>
            <CardTitle>Verification</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Verified className="w-4 h-4 text-blue-500" />
                <span className="text-sm">Photo Verified</span>
              </div>
              <Badge variant="default">Verified</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500" />
                <span className="text-sm">Profile Quality</span>
              </div>
              <Badge variant="secondary">Excellent</Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Verified profiles get 3x more matches and increased visibility.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}