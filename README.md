# ❤️ Husband Birthday Surprise Website

A **luxury, romantic, highly interactive digital birthday experience** crafted with React, TypeScript, Tailwind CSS, Framer Motion, and Web Audio API.

---

## 🌟 Core Features & Journey Overview

The website unfolds step-by-step as an interactive romantic journey:

1. **Opening Experience ✨**: Dark romantic starry sky with glowing ambient halos, floating heart particles, sound effects, and a glowing CTA button `"OPEN YOUR SURPRISE ✨"`. Clicking releases heart confetti & balloons while playing background romantic music.
2. **Scene 1 — The Birthday Reveal 🎂**: Animated floating balloons, glowing birthday cake, heartfelt reveal text, and smooth step navigation.
3. **Scene 2 — Photo Memory Gallery 📸**: Polaroid-style photo snapshot gallery (staggered & rotated) with custom memory captions, dates, locations, tape accents, and full-screen lightbox zoom with smooth backdrop blur.
4. **Scene 3 — "Why I Love You" 💌**: 8 interactive 3D cards facedown with secret teasers. Tapping a card flips it open in 3D with heart confetti and reveals a romantic message.
5. **Scene 4 — Memory Timeline 🕰️**: Vertical story timeline with chapter badges, dates, memory photos, and scroll-triggered animations.
6. **Scene 5 — Interactive Love Letter 💌**: Sealed envelope with a wax seal badge. Clicking `"OPEN LETTER ❤️"` unfolds paper stationery with handwritten script typography and romantic particles.
7. **Scene 6 — "How Well Do You Know Us?" 🎮**: Interactive 5-question couple quiz with playful option buttons, instant score feedback, fun facts, and a grand confetti shower at the end.
8. **Scene 7 — The Birthday Cake 🎂**: Interactive birthday cake with candles that flicker and can be tapped/clicked to blow them out! Blowing them out triggers smoke, screen dimming, star explosion, confetti, and a birthday wish reveal.
9. **Scene 8 — The Final Surprise 🎁**: Shaking animated gift box. Clicking `"OPEN GIFT 🎁"` opens the box with grand finale confetti, rising balloons, and a portrait photo frame revealing: `"YOU ARE MY FAVORITE PERSON IN THE WORLD ❤️"`.
10. **Final Screen ❤️**: Cinematic closing night-sky section with concluding quotes, replay button, quick scene jump menu, and customize guide.

---

## 🛠️ How to Customize Photos & Text

All personal data (names, photos, cards, timeline, letter, quiz) is centralized in a single clean config file:

📍 **`src/data/birthdayData.ts`**

### 1. Replacing Photos with Your Real Pictures
1. Place your photo files inside `public/images/` (e.g. `photo1.jpg`, `photo2.jpg`, etc.).
2. Open `src/data/birthdayData.ts` and set the photo URLs to `/images/photo1.jpg`, `/images/photo2.jpg`, etc.

### 2. Customizing Text Messages & Letter
- Change `husbandName` to your husband's name or favorite nickname.
- Edit `loveCards` array to customize your 8 reasons why you love him.
- Edit `loveLetter` to put your personal romantic letter text.
- Modify `timeline` items with your real story chapters and dates.
- Customize `quiz` questions and fun facts.

---

## 🚀 How to Run Locally

```bash
# Navigate to project directory
cd husband-birthday-surprise

# Install dependencies (if needed)
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173/` on your phone or laptop!
