
export interface Review {
  id: string;
  authorId: string;
  authorName: string;
  authorImageUrl: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface SocialLinks {
  instagram?: string;
  youtube?: string;
  tiktok?: string;
}

export interface Creator {
  id: string;
  email: string;
  displayName: string;
  niche: string;
  followerCount: number;
  bio: string;
  socialLinks: SocialLinks;
  profilePictureUrl: string;
  location: {
    name: string;
    lat: number;
    lng: number;
  };
  reviews: Review[];
  featured: boolean;
}

export enum CollabStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  DECLINED = 'DECLINED',
}

export interface CollabRequest {
  id: string;
  fromId: string;
  toId: string;
  fromName: string;
  fromProfilePictureUrl: string;
  message: string;
  suggestedDate: string;
  status: CollabStatus;
  createdAt: Date;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: Date;
}

export interface Chat {
    id: string;
    participantIds: string[];
    participantInfo: {
        [key: string]: {
            displayName: string;
            profilePictureUrl: string;
        }
    };
    lastMessage?: Message;
}
