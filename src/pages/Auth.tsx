import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Heart, Mail, Phone, Check } from 'lucide-react';

interface AuthProps {
  onAuthSuccess: (isNewUser: boolean) => void;
}

export default function Auth({ onAuthSuccess }: AuthProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [verificationStep, setVerificationStep] = useState<'input' | 'verify' | null>(null);
  const [contactMethod, setContactMethod] = useState<'email' | 'phone'>('email');
  const [contactValue, setContactValue] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');

  const handleSendVerification = async (method: 'email' | 'phone', value: string) => {
    setIsLoading(true);
    setContactMethod(method);
    setContactValue(value);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setVerificationStep('verify');
    setIsLoading(false);
  };

  const handleVerifyCode = async (code: string) => {
    setIsLoading(true);
    
    // Simulate verification
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (code === '123456') {
      setVerificationStep(null);
      onAuthSuccess(authMode === 'signup');
    } else {
      alert('Invalid verification code. Try 123456 for demo.');
    }
    
    setIsLoading(false);
  };

  const handleQuickAuth = async (method: 'email' | 'phone') => {
    const value = method === 'email' ? 'demo@aidating.com' : '+1234567890';
    await handleSendVerification(method, value);
  };

  if (verificationStep === 'verify') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-purple-50 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <CardTitle>Verify Your {contactMethod === 'email' ? 'Email' : 'Phone'}</CardTitle>
            <CardDescription>
              We sent a verification code to {contactValue}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="code">Verification Code</Label>
              <Input
                id="code"
                placeholder="Enter 6-digit code"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                maxLength={6}
                className="text-center text-lg tracking-widest"
              />
              <p className="text-sm text-muted-foreground mt-1">
                Demo: Use code <Badge variant="outline">123456</Badge>
              </p>
            </div>
            <Button 
              onClick={() => handleVerifyCode(verificationCode)}
              disabled={isLoading || verificationCode.length !== 6}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
            >
              {isLoading ? 'Verifying...' : 'Verify & Continue'}
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => setVerificationStep('input')}
              className="w-full"
            >
              Back to {authMode === 'signup' ? 'Sign Up' : 'Sign In'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-purple-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            Welcome to Aidating
          </CardTitle>
          <CardDescription>
            Find your perfect match with AI-powered compatibility
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={authMode} onValueChange={(value) => setAuthMode(value as 'signin' | 'signup')}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
              <TabsTrigger value="signin">Sign In</TabsTrigger>
            </TabsList>
            
            <TabsContent value="signup" className="space-y-4 mt-6">
              <div className="space-y-3">
                <Button
                  onClick={() => handleQuickAuth('email')}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  {isLoading ? 'Sending...' : 'Continue with Email'}
                </Button>
                
                <Button
                  onClick={() => handleQuickAuth('phone')}
                  disabled={isLoading}
                  variant="outline"
                  className="w-full"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {isLoading ? 'Sending...' : 'Continue with Phone'}
                </Button>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <Label htmlFor="signup-email">Email Address</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="your@email.com"
                    onChange={(e) => setContactValue(e.target.value)}
                  />
                </div>
                <Button
                  onClick={() => handleSendVerification('email', contactValue)}
                  disabled={isLoading || !contactValue}
                  variant="outline"
                  className="w-full"
                >
                  Sign Up with Email
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="signin" className="space-y-4 mt-6">
              <div className="space-y-3">
                <Button
                  onClick={() => handleQuickAuth('email')}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  {isLoading ? 'Sending...' : 'Continue with Email'}
                </Button>
                
                <Button
                  onClick={() => handleQuickAuth('phone')}
                  disabled={isLoading}
                  variant="outline"
                  className="w-full"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {isLoading ? 'Sending...' : 'Continue with Phone'}
                </Button>
              </div>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <Label htmlFor="signin-email">Email Address</Label>
                  <Input
                    id="signin-email"
                    type="email"
                    placeholder="your@email.com"
                    onChange={(e) => setContactValue(e.target.value)}
                  />
                </div>
                <Button
                  onClick={() => handleSendVerification('email', contactValue)}
                  disabled={isLoading || !contactValue}
                  variant="outline"
                  className="w-full"
                >
                  Sign In with Email
                </Button>
              </div>
            </TabsContent>
          </Tabs>
          
          <p className="text-xs text-center text-muted-foreground mt-6">
            By continuing you agree to our{' '}
            <a href="#" className="underline hover:text-primary">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="underline hover:text-primary">Privacy Policy</a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}