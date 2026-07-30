export type EntityId = string;

export interface User {
  id: EntityId;
  email: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
  updatedAt: string;
}

export interface Profile {
  userId: EntityId;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  stylePreferences: string[];
}

export interface Wardrobe {
  id: EntityId;
  ownerId: EntityId;
  name: string;
  description?: string;
}

export interface Category {
  id: EntityId;
  name: string;
  slug: string;
}

export interface Tag {
  id: EntityId;
  name: string;
}

export interface Collection {
  id: EntityId;
  wardrobeId: EntityId;
  name: string;
}

export interface Clothing {
  id: EntityId;
  wardrobeId: EntityId;
  categoryId: EntityId;
  name: string;
  colorHex?: string;
  imageUrl?: string;
  tagIds: EntityId[];
}

export interface Outfit {
  id: EntityId;
  wardrobeId: EntityId;
  name: string;
  itemIds: EntityId[];
  notes?: string;
}

export interface Favorite {
  id: EntityId;
  userId: EntityId;
  outfitId: EntityId;
}

export interface Notification {
  id: EntityId;
  userId: EntityId;
  title: string;
  body: string;
  read: boolean;
}

export interface Settings {
  userId: EntityId;
  theme: 'light' | 'dark' | 'system';
  timezone: string;
}

export interface Session {
  id: EntityId;
  userId: EntityId;
  expiresAt: string;
}
