import { Profile, Chat, Message, Advertisement } from '../types';

// Sample profiles for the dating app
export const profiles: Profile[] = [
  {
    id: '1',
    name: 'Emma',
    age: 28,
    photos: [
      '/images/Adventure.jpg',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=600&fit=crop&crop=face'
    ],
    shortBio: 'Adventure seeker and coffee enthusiast. Love exploring new places and trying different cuisines.',
    location: {
      city: 'New York',
      state: 'NY',
      country: 'USA',
      coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    occupation: 'Marketing Manager',
    education: 'bachelors',
    height: 165,
    interests: ['Travel', 'Photography', 'Coffee', 'Hiking', 'Art'],
    languages: ['English', 'Spanish'],
    smokingStatus: 'never',
    alcoholUse: 'socially',
    dietaryHabits: 'omnivore',
    hasPets: false,
    hasChildren: false,
    wantsChildren: 'maybe',
    relationshipGoals: 'serious_relationship',
    isVerified: true,
    followerCount: 1250,
    isFollowing: false,
    compatibilityScore: 92,
    aiAvatar: {
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      traits: ['adventurous', 'creative', 'outgoing'],
      compatibilityFactors: ['shared_interests', 'lifestyle_match', 'personality_fit']
    }
  },
  {
    id: '2',
    name: 'Sophia',
    age: 26,
    photos: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop&crop=face'
    ],
    shortBio: 'Yoga instructor and wellness coach. Passionate about mindful living and healthy lifestyle.',
    location: {
      city: 'Los Angeles',
      state: 'CA',
      country: 'USA',
      coordinates: { lat: 34.0522, lng: -118.2437 }
    },
    occupation: 'Yoga Instructor',
    education: 'bachelors',
    height: 168,
    interests: ['Yoga', 'Meditation', 'Healthy Cooking', 'Nature', 'Reading'],
    languages: ['English'],
    smokingStatus: 'never',
    alcoholUse: 'rarely',
    dietaryHabits: 'vegetarian',
    hasPets: true,
    hasChildren: false,
    wantsChildren: 'yes',
    relationshipGoals: 'serious_relationship',
    isVerified: true,
    followerCount: 890,
    isFollowing: false,
    compatibilityScore: 88,
    aiAvatar: {
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      traits: ['peaceful', 'health_conscious', 'spiritual'],
      compatibilityFactors: ['lifestyle_match', 'values_alignment', 'wellness_focus']
    }
  },
  {
    id: '3',
    name: 'Isabella',
    age: 30,
    photos: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=600&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=600&fit=crop&crop=face'
    ],
    shortBio: 'Tech entrepreneur and startup founder. Building the future one app at a time.',
    location: {
      city: 'San Francisco',
      state: 'CA',
      country: 'USA',
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    occupation: 'Tech Entrepreneur',
    education: 'masters',
    height: 172,
    interests: ['Technology', 'Startups', 'Innovation', 'Travel', 'Wine'],
    languages: ['English', 'French'],
    smokingStatus: 'never',
    alcoholUse: 'socially',
    dietaryHabits: 'omnivore',
    hasPets: false,
    hasChildren: false,
    wantsChildren: 'maybe',
    relationshipGoals: 'serious_relationship',
    isVerified: true,
    followerCount: 2100,
    isFollowing: false,
    compatibilityScore: 85,
    aiAvatar: {
      imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
      traits: ['ambitious', 'innovative', 'intelligent'],
      compatibilityFactors: ['career_driven', 'intellectual_match', 'future_oriented']
    }
  },
  {
    id: '4',
    name: 'Olivia',
    age: 25,
    photos: [
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=600&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=600&fit=crop&crop=face'
    ],
    shortBio: 'Artist and creative soul. Love painting, music, and everything that inspires creativity.',
    location: {
      city: 'Austin',
      state: 'TX',
      country: 'USA',
      coordinates: { lat: 30.2672, lng: -97.7431 }
    },
    occupation: 'Artist',
    education: 'bachelors',
    height: 160,
    interests: ['Art', 'Music', 'Painting', 'Creative Writing', 'Museums'],
    languages: ['English'],
    smokingStatus: 'occasionally',
    alcoholUse: 'socially',
    dietaryHabits: 'omnivore',
    hasPets: true,
    hasChildren: false,
    wantsChildren: 'no',
    relationshipGoals: 'casual_dating',
    isVerified: false,
    followerCount: 650,
    isFollowing: false,
    compatibilityScore: 78,
    aiAvatar: {
      imageUrl: 'https://images.unsplash.com/photo-1596815064285-45ed8a9c0463?w=150&h=150&fit=crop&crop=face',
      traits: ['creative', 'artistic', 'free_spirited'],
      compatibilityFactors: ['creative_compatibility', 'artistic_interests', 'lifestyle_match']
    }
  },
  {
    id: '5',
    name: 'Ava',
    age: 29,
    photos: [
      'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=400&h=600&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=600&fit=crop&crop=face'
    ],
    shortBio: 'Doctor and humanitarian. Passionate about helping others and making a positive impact.',
    location: {
      city: 'Chicago',
      state: 'IL',
      country: 'USA',
      coordinates: { lat: 41.8781, lng: -87.6298 }
    },
    occupation: 'Doctor',
    education: 'phd',
    height: 170,
    interests: ['Medicine', 'Volunteering', 'Reading', 'Classical Music', 'Travel'],
    languages: ['English', 'German', 'Spanish'],
    smokingStatus: 'never',
    alcoholUse: 'rarely',
    dietaryHabits: 'omnivore',
    hasPets: false,
    hasChildren: false,
    wantsChildren: 'yes',
    relationshipGoals: 'serious_relationship',
    isVerified: true,
    followerCount: 1800,
    isFollowing: false,
    compatibilityScore: 94,
    aiAvatar: {
      imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
      traits: ['compassionate', 'intelligent', 'dedicated'],
      compatibilityFactors: ['values_alignment', 'intellectual_match', 'life_goals']
    }
  }
];

// Sample chat conversations
export const chats: Chat[] = [
  {
    id: 'chat1',
    userId: '1',
    lastSeen: new Date(Date.now() - 300000), // 5 minutes ago
    isOnline: true,
    privacyLevel: 'medium',
    messages: [
      {
        id: 'msg1',
        senderId: '1',
        content: 'Hey! I saw your profile and loved your travel photos. Where was that beach picture taken?',
        timestamp: new Date(Date.now() - 3600000), // 1 hour ago
        type: 'text',
        isRead: true
      },
      {
        id: 'msg2',
        senderId: 'current-user',
        content: 'Hi Emma! That was in Santorini last summer. Such an amazing place! I see you love coffee - any favorite spots in the city?',
        timestamp: new Date(Date.now() - 3300000), // 55 minutes ago
        type: 'text',
        isRead: true
      },
      {
        id: 'msg3',
        senderId: '1',
        content: 'Oh wow, Santorini is on my bucket list! And yes, there\'s this little café in SoHo called Blue Bottle - their single origin is incredible ☕',
        timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
        type: 'text',
        isRead: false
      }
    ]
  },
  {
    id: 'chat2',
    userId: '2',
    lastSeen: new Date(Date.now() - 1800000), // 30 minutes ago
    isOnline: false,
    privacyLevel: 'high',
    messages: [
      {
        id: 'msg4',
        senderId: '2',
        content: 'Hi! I noticed we both love yoga and healthy living. Do you have a favorite studio in the city?',
        timestamp: new Date(Date.now() - 7200000), // 2 hours ago
        type: 'text',
        isRead: true
      },
      {
        id: 'msg5',
        senderId: 'current-user',
        content: 'Hey Sophia! Yes, I practice at CorePower mostly. Their heated vinyasa classes are amazing. What style do you teach?',
        timestamp: new Date(Date.now() - 6900000), // 1h 55m ago
        type: 'text',
        isRead: true
      }
    ]
  }
];

// Current user profile
export const currentUserProfile: Profile = {
  id: 'current-user',
  name: 'Alex',
  age: 27,
  photos: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop&crop=face'
  ],
  shortBio: 'Software engineer who loves hiking, photography, and discovering new restaurants.',
  location: {
    city: 'New York',
    state: 'NY',
    country: 'USA',
    coordinates: { lat: 40.7128, lng: -74.0060 }
  },
  occupation: 'Software Engineer',
  education: 'masters',
  height: 178,
  interests: ['Technology', 'Hiking', 'Photography', 'Food', 'Travel', 'Music'],
  languages: ['English'],
  smokingStatus: 'never',
  alcoholUse: 'socially',
  dietaryHabits: 'omnivore',
  hasPets: false,
  hasChildren: false,
  wantsChildren: 'maybe',
  relationshipGoals: 'serious_relationship',
  isVerified: true,
  followerCount: 950,
  isFollowing: false,
  aiAvatar: {
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    traits: ['tech_savvy', 'adventurous', 'creative'],
    compatibilityFactors: ['shared_interests', 'lifestyle_match', 'career_compatibility']
  }
};

// Sample advertisements
export const advertisements: Advertisement[] = [
  {
    id: 'ad1',
    type: 'premium_feature',
    title: 'Boost Your Profile',
    description: 'Get 10x more matches with Premium visibility',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
    ctaText: 'Try Premium',
    targetUrl: '/premium'
  },
  {
    id: 'ad2',
    type: 'sponsored_content',
    title: 'Perfect Date Spots',
    description: 'Discover the best restaurants for your next date',
    imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
    ctaText: 'Explore',
    targetUrl: '/date-spots'
  }
];

// Helper function to get profile by ID
export const getProfileById = (id: string): Profile | undefined => {
  if (id === 'current-user') {
    return currentUserProfile;
  }
  return profiles.find(profile => profile.id === id);
};

// Helper function to get chat by ID
export const getChatById = (id: string): Chat | undefined => {
  return chats.find(chat => chat.id === id);
};