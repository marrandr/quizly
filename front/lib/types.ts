export type CurrentUser = {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  bio: string;
  avatar_url: string;
  level: number;
  xp: number;
  is_online: boolean;
  last_seen_at: string | null;
  date_joined: string;
  updated_at: string;
};

export type PublicUser = {
  id: number;
  username: string;
  avatar_url: string;
  bio: string;
  level: number;
  xp: number;
  is_online: boolean;
  last_seen_at: string | null;
  date_joined: string;
};

export type ProfileUpdate = Pick<
  CurrentUser,
  "first_name" | "last_name" | "bio"
>;

export type LoginResponse = {
  detail: string;
  username: string;
};
