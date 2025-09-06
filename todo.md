# Aidating Dating App - MVP Implementation Plan

## Core Files to Create (Max 8 files limit)

### 1. **src/types/index.ts** - Type definitions
- User, Profile, Match, Message, Avatar types
- Enums for preferences, sorting options
- API response types

### 2. **src/data/mockData.ts** - Mock data
- Sample user profiles (20+ users)
- Mock AI avatars, messages, matches
- Advertisement data

### 3. **src/pages/Auth.tsx** - Authentication page
- Sign up/Sign in forms
- Email/phone verification UI
- Redirect to onboarding for new users

### 4. **src/pages/Onboarding.tsx** - 3-step onboarding flow
- Step 1: Personal profile (photos, basic info, interests)
- Step 2: Match preferences (age range, filters)
- Step 3: AI avatar creation
- Progress indicator and navigation

### 5. **src/pages/Home.tsx** - Main timeline feed
- 3 visible + 17 blurred profile cards
- Swipe mechanics (left/right)
- Feed replenishment logic
- Sorting options (distance, avatar similarity, followers)
- Advertisement cards every 5 positions

### 6. **src/pages/Chat.tsx** - Messaging interface
- Chat list with recent matches
- Individual chat view with real-time messaging
- Privacy controls for follower viewing

### 7. **src/pages/Profile.tsx** - User profile management
- View/edit personal profile
- Avatar display and regeneration
- Settings and preferences

### 8. **src/components/Layout.tsx** - App layout with navigation
- Persistent bottom navigation bar
- Route management
- Profile modal overlay

## Key Features Implementation:

### Authentication & Onboarding
- ✅ Sign up/Sign in with email/phone
- ✅ 3-step guided onboarding
- ✅ Photo upload (up to 3 photos)
- ✅ Comprehensive profile fields
- ✅ AI avatar creation interface

### Timeline Feed
- ✅ Vertical timeline with 3 visible cards
- ✅ 17 blurred queued profiles
- ✅ Swipe mechanics (like/dislike)
- ✅ Feed replenishment after swipes
- ✅ Advertisement insertion every 5 cards
- ✅ Sorting options (distance, avatar, followers)

### Profile & Matching
- ✅ Profile cards with follow functionality
- ✅ Follower count display
- ✅ Full profile modal
- ✅ Mutual matching system
- ✅ AI avatar similarity scoring

### Communication
- ✅ Chat list for matched users
- ✅ Real-time messaging interface
- ✅ Privacy controls for follower viewing
- ✅ Message status indicators

### Navigation
- ✅ Bottom navigation (Profile, Messages, Followers, Likes, Find Matches)
- ✅ Profile editing capabilities
- ✅ Responsive design

## Technical Approach:
- Use React with TypeScript and Tailwind CSS
- Shadcn-ui components for consistent UI
- Mock data for demonstration
- Local state management with React hooks
- Responsive design for mobile-first experience
- Smooth animations and transitions