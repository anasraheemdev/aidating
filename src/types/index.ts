export interface User {
  id: string;
  email?: string;
  phone?: string;
  isVerified: boolean;
  profile?: Profile;
  createdAt: Date;
  lastActive: Date;
}

export interface Profile {
  id: string;
  userId: string;
  // Personal Info
  name: string;
  age: number;
  gender: Gender;
  photos: string[];
  height: number; // in cm
  weight: number; // in kg
  education: EducationLevel;
  zodiacSign: ZodiacSign;
  politicalOrientation: PoliticalOrientation;
  languages: string[];
  smokingStatus: SmokingStatus;
  alcoholUse: AlcoholUse;
  dietaryHabits: DietaryHabits;
  hasChildren: boolean;
  hasPets: boolean;
  religiousBelief?: ReligiousBelief;
  interests: string[];
  occupation: string;
  selfDescription: string;
  shortBio: string;
  
  // Location & Social
  location: Location;
  followerCount: number;
  isFollowing?: boolean;
  isVerified: boolean;
  
  // AI Avatar
  aiAvatar?: AIAvatar;
  
  // Preferences
  preferences?: MatchPreferences;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

export interface MatchPreferences {
  ageRange: [number, number];
  genders: Gender[];
  heightRange?: [number, number];
  weightRange?: [number, number];
  maxDistance: number;
  education?: EducationLevel[];
  zodiacSigns?: ZodiacSign[];
  politicalOrientations?: PoliticalOrientation[];
  languages?: string[];
  smokingStatus?: SmokingStatus[];
  alcoholUse?: AlcoholUse[];
  dietaryHabits?: DietaryHabits[];
  hasChildren?: boolean;
  hasPets?: boolean;
  religiousBeliefs?: ReligiousBelief[];
  occupations?: string[];
}

export interface AIAvatar {
  id: string;
  imageUrl: string;
  attributes: {
    faceShape: FaceShape;
    eyeColor: EyeColor;
    hairColor: HairColor;
    hairStyle: HairStyle;
    educationLevel: EducationLevel;
  };
  createdAt: Date;
}

export interface Location {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
}

export interface Match {
  id: string;
  user1Id: string;
  user2Id: string;
  createdAt: Date;
  chatId: string;
  isActive: boolean;
}

export interface Chat {
  id: string;
  matchId: string;
  participants: string[];
  messages: Message[];
  isPublicToFollowers: boolean;
  publicConsentFrom: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  content: string;
  type: MessageType;
  isRead: boolean;
  createdAt: Date;
}

export interface SwipeAction {
  id: string;
  swiperId: string;
  targetId: string;
  action: SwipeType;
  createdAt: Date;
}

export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  createdAt: Date;
}

export interface Advertisement {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  targetUrl: string;
  isActive: boolean;
}

// Enums
export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  NON_BINARY = 'non-binary',
  OTHER = 'other'
}

export enum EducationLevel {
  HIGH_SCHOOL = 'high_school',
  SOME_COLLEGE = 'some_college',
  BACHELORS = 'bachelors',
  MASTERS = 'masters',
  PHD = 'phd',
  TRADE_SCHOOL = 'trade_school',
  OTHER = 'other'
}

export enum ZodiacSign {
  ARIES = 'aries',
  TAURUS = 'taurus',
  GEMINI = 'gemini',
  CANCER = 'cancer',
  LEO = 'leo',
  VIRGO = 'virgo',
  LIBRA = 'libra',
  SCORPIO = 'scorpio',
  SAGITTARIUS = 'sagittarius',
  CAPRICORN = 'capricorn',
  AQUARIUS = 'aquarius',
  PISCES = 'pisces'
}

export enum PoliticalOrientation {
  LIBERAL = 'liberal',
  CONSERVATIVE = 'conservative',
  MODERATE = 'moderate',
  LIBERTARIAN = 'libertarian',
  PROGRESSIVE = 'progressive',
  APOLITICAL = 'apolitical',
  OTHER = 'other'
}

export enum SmokingStatus {
  NEVER = 'never',
  OCCASIONALLY = 'occasionally',
  REGULARLY = 'regularly',
  TRYING_TO_QUIT = 'trying_to_quit'
}

export enum AlcoholUse {
  NEVER = 'never',
  OCCASIONALLY = 'occasionally',
  SOCIALLY = 'socially',
  REGULARLY = 'regularly'
}

export enum DietaryHabits {
  OMNIVORE = 'omnivore',
  VEGETARIAN = 'vegetarian',
  VEGAN = 'vegan',
  PESCATARIAN = 'pescatarian',
  KETO = 'keto',
  PALEO = 'paleo',
  GLUTEN_FREE = 'gluten_free',
  OTHER = 'other'
}

export enum ReligiousBelief {
  CHRISTIAN = 'christian',
  MUSLIM = 'muslim',
  JEWISH = 'jewish',
  HINDU = 'hindu',
  BUDDHIST = 'buddhist',
  ATHEIST = 'atheist',
  AGNOSTIC = 'agnostic',
  SPIRITUAL = 'spiritual',
  OTHER = 'other'
}

export enum FaceShape {
  OVAL = 'oval',
  ROUND = 'round',
  SQUARE = 'square',
  HEART = 'heart',
  DIAMOND = 'diamond',
  OBLONG = 'oblong'
}

export enum EyeColor {
  BROWN = 'brown',
  BLUE = 'blue',
  GREEN = 'green',
  HAZEL = 'hazel',
  GRAY = 'gray',
  AMBER = 'amber'
}

export enum HairColor {
  BLACK = 'black',
  BROWN = 'brown',
  BLONDE = 'blonde',
  RED = 'red',
  GRAY = 'gray',
  WHITE = 'white',
  OTHER = 'other'
}

export enum HairStyle {
  SHORT = 'short',
  MEDIUM = 'medium',
  LONG = 'long',
  CURLY = 'curly',
  STRAIGHT = 'straight',
  WAVY = 'wavy',
  BALD = 'bald'
}

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  EMOJI = 'emoji'
}

export enum SwipeType {
  LIKE = 'like',
  DISLIKE = 'dislike',
  SUPER_LIKE = 'super_like'
}

export enum SortOption {
  DISTANCE = 'distance',
  AVATAR_SIMILARITY = 'avatar_similarity',
  FOLLOWERS = 'followers'
}

export interface FeedState {
  visibleProfiles: Profile[];
  blurredProfiles: Profile[];
  advertisements: Advertisement[];
  sortOption: SortOption;
  currentIndex: number;
}

export interface OnboardingState {
  currentStep: number;
  personalProfile: Partial<Profile>;
  matchPreferences: Partial<MatchPreferences>;
  aiAvatar: Partial<AIAvatar>;
}