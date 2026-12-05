# Upkeeps

> Uber for home services in Delhi/NCR. Households post a job, verified pros bid in real time.

Upkeeps is a home services marketplace app that connects households with plumbers, electricians, cleaners and appliance technicians through a real-time bidding model.

> **Status:** 🚧 Early development (Pre-Phase). Things will change quickly.

---

## ✨ What it does

- **Post a job:** describe what needs fixing and where
- **Get live bids:** nearby service providers bid in real time
- **Pick your pro:** compare and choose the one that fits
- **Pay securely:** payments handled through Razorpay

## 🧰 Tech Stack

| Layer | Tools |
|---|---|
| App | React Native, Expo, TypeScript |
| Styling | NativeWind (Tailwind) |
| State & data | Zustand, TanStack Query |
| Backend | Supabase (Postgres, PostGIS, Realtime, Edge Functions) |
| Payments | Razorpay |
| Monitoring | Sentry |

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS)
- npm
- Expo Go app or an Android/iOS emulator
- A Supabase project

### Setup

```bash
# Clone the repo
git clone https://github.com/<your-username>/upkeeps-app.git
cd upkeeps-app

# Install dependencies
npm install

# Copy env template and fill in your keys
cp .env.example .env

# Start the dev server
npx expo start
```

### Environment variables

Create a `.env` file with your own values:

```env
EXPO_PUBLIC_SUPABASE_URL=your-supabase-url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

> Never commit real keys. `.env` is gitignored.

### Database

SQL migrations live in the migrations folder. Apply them to your Supabase project in order. Note that `pg_cron` must be enabled on the real project through the Supabase dashboard or CLI.

## 🗺️ Roadmap

- [x] Project scaffolding, design tokens, base UI components
- [x] Database migrations
- [ ] Routing skeleton, linting and error monitoring setup
- [ ] Core booking and bidding flow
- [ ] Provider onboarding and KYC
- [ ] Payments and commission handling

## 🤝 Contributing

This is a team project in active development. If you're part of the team, create a feature branch and keep PRs small.

## 📄 License

Copyright © 2026 Mohd Aas Khan. All rights reserved. See [LICENSE](LICENSE) for details.

---

Built in Delhi/NCR 🇮🇳
