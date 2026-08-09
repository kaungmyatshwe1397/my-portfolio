// Single source of truth for user profile data
// All components that need profile info should import from here

import type { Profile } from "@/lib/types";

export const profile: Profile = {
  name: "Kaung Myat Shwe",
  title: "Full Stack Developer",
  bio: "Passionate about building modern web applications with clean code and great user experiences. I love working with React, Next.js, and exploring new technologies.",
  avatar: "/images/profilePic.jpg",
  email: "kaungmyatshwe1@gmail.com",
  location: "Myanmar",
  social: {
    github: "https://github.com/kaungmyatshwe1397",
    linkedin: "https://linkedin.com/in/kaungmyat-shwe-017a6a363",
    twitter: "https://twitter.com/kaungmyatshwe",
    website: "https://kaungmyatshwe1397.vercel.app",
  },
};
