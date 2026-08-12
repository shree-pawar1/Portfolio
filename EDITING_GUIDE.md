# 🎬 SHRINIVAS PAWAR PORTFOLIO — EASY EDITING GUIDE

Welcome to your freelance video editor portfolio website! This site is designed with a **centralized configuration system**. You can change your name, contact links, profile photo, social accounts, services, software, and portfolio projects **without touching any code or UI components**.

---

## 📍 1. Centralized File Locations

All of your editable data is stored inside the `src/data/` folder:

| What you want to edit | File to open |
| :--- | :--- |
| Name, Email, Instagram, WhatsApp, Bio, Photo Path, Software | `src/data/profile.js` |
| Video Projects, Thumbnails, Video Links, Categories | `src/data/projects.js` |
| Services offered (01 to 08) | `src/data/services.js` |
| Social Media links (YouTube, LinkedIn, Behance) | `src/data/socials.js` |

---

## 👤 2. How to Edit Your Profile Details

Open `src/data/profile.js`:

### 🔹 How to change your Name:
Change the `name` field:
```javascript
export const profile = {
  name: "Shrinivas Pawar", // Change this to your new name
  ...
};
```

### 🔹 How to change your Professional Email:
Change the `email` field:
```javascript
email: "your.name@gmail.com", // Your real email address
```

### 🔹 How to change your Instagram Link & Handle:
Change the `instagram` object:
```javascript
instagram: {
  username: "@lowkyism",
  url: "https://instagram.com/lowkyism" // Your real Instagram profile link
},
```

### 🔹 How to change your WhatsApp Link & Number:
Change the `whatsapp` object:
```javascript
whatsapp: {
  number: "+91 98765 43210",
  url: "https://wa.me/919876543210?text=Hi%20Shrinivas,%20I'd%20like%20to%20discuss%20a%20video%20project."
},
```

### 🔹 How to change your Profile Photo:
1. Save your portrait photo inside `public/images/profile.jpg`.
2. Open `src/data/profile.js` and set:
```javascript
profileImage: "/images/profile.jpg",
hasProvidedImage: true, // Set this to true so your photo displays!
```

### 🔹 How to change your Bio & Tagline:
Edit the `tagline`, `supportingText`, or `bio` strings:
```javascript
tagline: "I TURN RAW FOOTAGE INTO CONTENT WORTH WATCHING.",
bio: "Write your custom bio story here...",
```

---

## 🎞️ 3. How to Manage Your Portfolio Projects

Open `src/data/projects.js`:

### 🔹 How to Add a Local MP4 Video:
1. Save your video file inside `public/videos/my-new-edit.mp4`.
2. Save your video poster thumbnail in `public/images/my-new-edit.jpg`.
3. Open `src/data/projects.js` and add a new object to the `projects` array:

```javascript
{
  id: "project-7",
  title: "New Streetwear Lookbook",
  category: "FASHION", // Options: "FASHION", "SOCIAL", "MOTION", "LIFESTYLE", "CINEMATIC", "PROMOTIONAL"
  description: "Dynamic 9:16 short form video for streetwear clothing launch.",
  video: "/videos/my-new-edit.mp4",
  thumbnail: "/images/my-new-edit.jpg",
  type: "local",
  featured: true,
  aspectRatio: "vertical", // "vertical" (9:16) or "horizontal" (16:9)
  duration: "0:30",
  year: "2026",
  tags: ["Fashion", "Reels", "Streetwear"]
}
```

### 🔹 How to Add a YouTube or YouTube Shorts Video:
Set `type: "youtube"` and paste the YouTube link:
```javascript
video: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
type: "youtube",
```

### 🔹 How to Add a Vimeo Video:
Set `type: "vimeo"` and paste the Vimeo link:
```javascript
video: "https://vimeo.com/YOUR_VIDEO_ID",
type: "vimeo",
```

### 🔹 How to Remove a Project:
Simply delete the project's `{ ... }` block from `projects.js`.

---

## 🛠️ 4. How to Change Services & Software

- **Services**: Open `src/data/services.js` and edit titles, descriptions, or tags.
- **Software**: Open `src/data/profile.js` and edit the `software` array.

---

## 🚀 5. How to Run Locally & Build

Open your terminal inside the project directory (`shrinivas-pawar-portfolio`):

```bash
# 1. Install dependencies
npm install

# 2. Start the local dev server
npm run dev

# 3. Build production output
npm run build
```

---

## 🌐 6. How to Deploy & Connect a Custom Domain

### Deploying to Vercel (Recommended — Free & Fast):
1. Push your repository to **GitHub**.
2. Go to [vercel.com](https://vercel.com) and log in.
3. Click **"Add New Project"** and select your GitHub repository.
4. Framework Preset will automatically detect **Vite**.
5. Click **"Deploy"**. Your portfolio will be live in 30 seconds!

### Connecting a Custom Domain (e.g. `lowkyism.com` or `shrinivaspawar.com`):
1. In your Vercel project dashboard, go to **Settings → Domains**.
2. Type your domain name (e.g. `lowkyism.com`) and click **Add**.
3. Log in to your domain registrar (GoDaddy, Namecheap, Google Domains/Porkbun).
4. Update your DNS settings:
   - **A Record**: `@` pointing to `76.76.21.21`
   - **CNAME Record**: `www` pointing to `cname.vercel-dns.com`
5. Vercel will automatically generate a free SSL (HTTPS) certificate for your domain!
