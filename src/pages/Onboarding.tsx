import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  ArrowLeft, 
  ArrowRight, 
  Upload, 
  Sparkles, 
  MapPin, 
  Heart,
  User,
  Camera,
  Target,
  Zap
} from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const interests = [
  'Travel', 'Photography', 'Music', 'Art', 'Sports', 'Fitness', 'Cooking', 'Reading',
  'Movies', 'Gaming', 'Dancing', 'Hiking', 'Yoga', 'Technology', 'Fashion', 'Food',
  'Nature', 'Animals', 'Writing', 'Learning', 'Adventure', 'Culture'
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    bio: '',
    occupation: '',
    education: '',
    location: '',
    height: '',
    interests: [] as string[],
    photos: [] as string[],
    lookingFor: '',
    ageRange: [25, 35] as [number, number],
    maxDistance: 50,
    aiAvatarGenerated: false
  });

  const totalSteps = 6;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      // In a real app, you would upload these files and get URLs back
      const newPhotos = Array.from(files).map(file => URL.createObjectURL(file));
      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, ...newPhotos].slice(0, 6) // Max 6 photos
      }));
    }
  };

  const generateAIAvatar = () => {
    // Simulate AI avatar generation
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        aiAvatarGenerated: true
      }));
      alert('AI Avatar generated successfully! This will help match you with compatible profiles.');
    }, 2000);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-purple-500" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                    placeholder="25"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                  placeholder="Tell us about yourself..."
                  className="min-h-[100px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="occupation">Occupation</Label>
                  <Input
                    id="occupation"
                    value={formData.occupation}
                    onChange={(e) => setFormData(prev => ({ ...prev, occupation: e.target.value }))}
                    placeholder="Software Engineer"
                  />
                </div>
                <div>
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                    placeholder="175"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="education">Education</Label>
                <Select onValueChange={(value) => setFormData(prev => ({ ...prev, education: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select education level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high_school">High School</SelectItem>
                    <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                    <SelectItem value="masters">Master's Degree</SelectItem>
                    <SelectItem value="phd">PhD</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="location">Location</Label>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="New York, NY"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-500" />
                Interests
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Select your interests to help us find better matches for you.
              </p>
              
              <div className="grid grid-cols-2 gap-2">
                {interests.map(interest => (
                  <div key={interest} className="flex items-center space-x-2">
                    <Checkbox
                      id={interest}
                      checked={formData.interests.includes(interest)}
                      onCheckedChange={() => handleInterestToggle(interest)}
                    />
                    <Label htmlFor={interest} className="text-sm cursor-pointer">
                      {interest}
                    </Label>
                  </div>
                ))}
              </div>

              {formData.interests.length > 0 && (
                <div>
                  <Label>Selected Interests ({formData.interests.length})</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.interests.map(interest => (
                      <Badge key={interest} variant="secondary">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        );

      case 2:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-blue-500" />
                Photos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Add up to 6 photos. Your first photo will be your main profile picture.
              </p>

              <div className="grid grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="aspect-square relative">
                    {formData.photos[index] ? (
                      <div className="relative w-full h-full">
                        <img
                          src={formData.photos[index]}
                          alt={`Photo ${index + 1}`}
                          className="w-full h-full object-cover rounded-lg"
                        />
                        {index === 0 && (
                          <Badge className="absolute top-1 left-1 text-xs">Main</Badge>
                        )}
                      </div>
                    ) : (
                      <label className="w-full h-full border-2 border-dashed border-muted-foreground/25 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors">
                        <Camera className="w-6 h-6 text-muted-foreground mb-1" />
                        <span className="text-xs text-muted-foreground">Add Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                <Upload className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-800">
                  Profiles with photos get 10x more matches!
                </span>
              </div>
            </CardContent>
          </Card>
        );

      case 3:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-500" />
                AI Avatar
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Generate an AI avatar that represents your ideal match. This helps our algorithm find more compatible profiles.
              </p>

              <div className="text-center space-y-4">
                {formData.aiAvatarGenerated ? (
                  <div className="space-y-4">
                    <Avatar className="w-24 h-24 mx-auto">
                      <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" />
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    <div className="text-center">
                      <h3 className="font-medium text-green-600">AI Avatar Generated!</h3>
                      <p className="text-sm text-muted-foreground">
                        Your AI avatar will help match you with compatible profiles
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      onClick={generateAIAvatar}
                      className="w-full"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Regenerate Avatar
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-purple-500" />
                    </div>
                    <Button
                      onClick={generateAIAvatar}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Generate AI Avatar
                    </Button>
                  </div>
                )}
              </div>

              <div className="bg-purple-50 p-3 rounded-lg">
                <h4 className="font-medium text-sm mb-2">How it works:</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• AI analyzes your photos and preferences</li>
                  <li>• Creates an avatar representing your ideal match</li>
                  <li>• Matches you with visually similar profiles</li>
                  <li>• Increases compatibility accuracy by 40%</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        );

      case 4:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-green-500" />
                Match Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Looking for</Label>
                <Select onValueChange={(value) => setFormData(prev => ({ ...prev, lookingFor: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="What are you looking for?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="serious_relationship">Serious Relationship</SelectItem>
                    <SelectItem value="casual_dating">Casual Dating</SelectItem>
                    <SelectItem value="friendship">Friendship</SelectItem>
                    <SelectItem value="networking">Networking</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Age Range: {formData.ageRange[0]} - {formData.ageRange[1]}</Label>
                <div className="flex items-center gap-4 mt-2">
                  <Input
                    type="number"
                    value={formData.ageRange[0]}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      ageRange: [parseInt(e.target.value) || 18, prev.ageRange[1]]
                    }))}
                    className="w-20"
                    min="18"
                    max="100"
                  />
                  <span className="text-muted-foreground">to</span>
                  <Input
                    type="number"
                    value={formData.ageRange[1]}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      ageRange: [prev.ageRange[0], parseInt(e.target.value) || 100]
                    }))}
                    className="w-20"
                    min="18"
                    max="100"
                  />
                </div>
              </div>

              <div>
                <Label>Maximum Distance: {formData.maxDistance}km</Label>
                <div className="mt-2">
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={formData.maxDistance}
                    onChange={(e) => setFormData(prev => ({ ...prev, maxDistance: parseInt(e.target.value) }))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>1km</span>
                    <span>100km</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-3 rounded-lg">
                <h4 className="font-medium text-sm mb-2">Smart Matching</h4>
                <p className="text-xs text-muted-foreground">
                  Our AI considers your preferences, interests, and compatibility scores to show you the most relevant profiles first.
                </p>
              </div>
            </CardContent>
          </Card>
        );

      case 5:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                Ready to Start!
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                
                <div>
                  <h3 className="text-xl font-bold mb-2">You're all set!</h3>
                  <p className="text-muted-foreground">
                    Your profile is complete and ready to find amazing matches.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="font-medium text-blue-800">Profile Complete</div>
                    <div className="text-blue-600">100%</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="font-medium text-green-800">AI Avatar</div>
                    <div className="text-green-600">{formData.aiAvatarGenerated ? 'Generated' : 'Pending'}</div>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <div className="font-medium text-purple-800">Interests</div>
                    <div className="text-purple-600">{formData.interests.length} selected</div>
                  </div>
                  <div className="bg-pink-50 p-3 rounded-lg">
                    <div className="font-medium text-pink-800">Photos</div>
                    <div className="text-pink-600">{formData.photos.length} uploaded</div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">What's Next?</h4>
                  <ul className="text-sm text-muted-foreground space-y-1 text-left">
                    <li>• Browse and discover compatible profiles</li>
                    <li>• Use AI-powered matching for better connections</li>
                    <li>• Start meaningful conversations</li>
                    <li>• Find your perfect match!</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          
          <div className="text-center">
            <h1 className="font-bold text-lg">Setup Profile</h1>
            <p className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {totalSteps}
            </p>
          </div>
          
          <div className="w-8" /> {/* Spacer */}
        </div>

        {/* Progress */}
        <div className="mb-6">
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <div className="mb-6">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="flex-1"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <Button
            onClick={handleNext}
            className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
          >
            {currentStep === totalSteps - 1 ? 'Complete' : 'Next'}
            {currentStep !== totalSteps - 1 && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
}