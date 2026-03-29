// PATH: lib/types.ts  →  TypeScript interfaces (User, Blog, Comment)

export interface User {
  user_id: number;
  username: string;
  email: string;
  is_admin: boolean;
}

export interface Blog {
  blog_id: number;
  title: string;
  content: string;
  created_at: string;
  author: User;
}

export interface Comment {
  comment_id: number;
  text: string;
  created_at: string;
  author: User;
  blog_id: number;
}