# 👑 Master Saurav Shop — 3D Luxury Watch Showcase

An ultra-premium, interactive 3D Web Experience built for luxury product presentation. Featuring scroll-driven theater curtain reveals, real-time mechanical timepiece synchronization, and dynamic 360° product interaction.

---

## 📸 Output & Visual Showcase Previews

### 1. 👑 Hero Landing Screen
> *Welcome to Master Saurav Shop with golden letter stagger animation, ambient star particles, and luxury frame accents.*

![Hero Section Preview](assets/hero_preview.png)

---

### 2. 🎭 Scroll-Driven Velvet Curtain Reveal
> *Full-screen theater curtains closing seamlessly with silk folds and 'Presenting A Masterpiece' transition text.*

![Curtain Transition Preview](assets/curtain_preview.png)

---

### 3. ⌚ 3D Real-Time Watch Showcase
> *Photorealistic 3D timepiece featuring live clock hand movement, sapphire crystal transmission, 120-knurl gold bezel, and 360° orbit rotation.*

![3D Watch Showcase Preview](assets/watch_preview.png)

---

## 🌟 Key Attraction Points & Highlights

### 1. 👑 Royalty Hero Entrance
- **3D Letter Stagger Reveal**: Cinematic entrance text animation for **"Welcome to Master Saurav Shop"** with 3D perspective rotation and golden shimmer gradient.
- **Interactive Constellation Particles**: Custom canvas-rendered ambient particle constellation floating in 3D space with subtle golden connections.
- **Micro-Animations & Framing**: Corner-frame accents and luxury mouse-scroll indicator guiding user interaction.

### 2. 🎭 Scroll-Driven Velvet Curtain Reveal
- **GSAP ScrollTrigger Sync**: Scroll-linked theater curtains that sweep closed smoothly when scrolling down, pinning the showcase in place.
- **Procedural Silk Folds & Shading**: Multi-layered depth gradients simulating velvet folds with realistic light falloff and shadows.
- **"Presenting A Masterpiece" Transition**: Elegant text reveal overlay during curtain closure before opening to reveal the 3D watch.

### 3. ⌚ Real-Time 3D Mechanical Timepiece
- **Live Clock Synchronization**: Watch hands (Hour, Minute, Second) lie flat on the dial and rotate in **real-time based on your actual system clock**.
- **Procedural Geometry Engine**: Crafted purely using Three.js primitive geometries and custom canvas textures—zero heavy external 3D files needed.
- **Sapphire Glass & Metallic Shading**:
  - PBR Stainless Steel case with chamfered edges
  - 120-knurl precision gold bezel
  - Sapphire crystal lens with Physical IOR (1.77) transmission
  - Stitched leather strap with bump-mapped grain and stainless steel buckle
  - Custom canvas dial with **"MASTER SAURAV"** typography, date window, and small seconds sub-dial.

### 4. 🔄 360° Interactive Studio Exploration
- **Orbit Controls & Auto-Rotate**: Smooth 360-degree drag rotation with inertia damping and intelligent auto-rotation resume.
- **Multi-Point Studio Lighting**: 5-light setup featuring Key Light, Fill Light, Golden Rim Light, Accent Point Light, and Specular Spotlight.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Core Architecture** | HTML5, Modern ES6+ JavaScript |
| **3D Rendering Engine** | [Three.js](https://threejs.org/) (WebGL, PCFSoftShadows, PBR Materials) |
| **Scroll & Motion Physics** | [GSAP 3](https://gsap.com/) + ScrollTrigger Plugin |
| **Design Tokens & Styling** | Custom Vanilla CSS (Dark Gold Royalty Palette, Flexbox/Grid) |
| **Fonts** | Google Fonts (*Playfair Display*, *Cormorant Garamond*, *Inter*) |

---

## 📂 Project Directory Structure

```
3d web/
├── assets/               # Showcase Output Previews & Screenshots
│   ├── hero_preview.png
│   ├── curtain_preview.png
│   └── watch_preview.png
├── index.html            # Main HTML5 Document (SEO & Accessibility ready)
├── css/
│   └── style.css         # Complete Luxury Design System & Curtain Styles
└── js/
    ├── app.js            # Particle Canvas Engine & GSAP ScrollTrigger Logic
    └── watch3d.js        # Three.js 3D Model, Live Time System & Studio Lights
```

---

## 🚀 How to Run Locally

Because the project uses ES Modules (`importmap`), it should be served over an HTTP server.

1. **Clone or Navigate to the Directory**:
   ```bash
   cd "coding apps/3d web"
   ```

2. **Launch a Local Server**:
   ```bash
   npx serve .
   ```
   *Or use Python:*
   ```bash
   python -m http.server 3000
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:3000` (or `http://localhost:5000`).

---

## 🎮 How to Experience

1. **Hero Intro**: Watch the 3D staggered title reveal for **"Welcome to Master Saurav Shop"**.
2. **Scroll Down**: Scroll down to trigger the velvet curtain closing animation.
3. **The Reveal**: The curtains open smoothly to reveal the live mechanical timepiece.
4. **Interact**: Click and drag the watch 360° to inspect details, hands, bevels, and strap!

---

*Designed & Developed for **Master Saurav Shop** — Timeless Elegance & 3D Engineering.*
