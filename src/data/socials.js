import { profile } from './profile';

/**
 * CENTRALIZED SOCIAL LINKS CONFIGURATION
 * 
 * Only active platforms with valid URLs will be displayed on the website.
 * Set url to "" or null if you don't use a specific platform.
 */
export const socials = [
  {
    id: "instagram",
    name: "Instagram",
    username: profile.instagram.username,
    url: profile.instagram.url,
    icon: "Instagram",
    primary: true
  },
  {
    id: "email",
    name: "Email",
    username: profile.email,
    url: `mailto:${profile.email}`,
    icon: "Mail",
    primary: true
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    username: "Direct Chat",
    url: profile.whatsapp.url,
    icon: "MessageCircle",
    primary: true
  },
  {
    id: "youtube",
    name: "YouTube",
    username: "", // Fill if available, e.g. "Shrinivas Pawar"
    url: "", // Fill if available, e.g. "https://youtube.com/@lowkyism"
    icon: "Youtube",
    primary: false
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    username: "",
    url: "", // Fill if available
    icon: "Linkedin",
    primary: false
  },
  {
    id: "behance",
    name: "Behance",
    username: "",
    url: "", // Fill if available
    icon: "Layers",
    primary: false
  }
];

// Helper helper function to return only active links
export const getActiveSocials = () => socials.filter(s => s.url && s.url.trim() !== "");
