# 🤨 Küçümseyen Bot - Next.js Edition

Sorduğunuz her soruya laf sokan ve küçümseyen tonda cevap veren eğlenceli bir chatbot. Next.js 14, TypeScript ve Tailwind CSS ile geliştirilmiştir.

## Özellikler

- ✨ Sorulara alaycı ve küçümseyen cevaplar
- 🤖 **OpenAI GPT-4 entegrasyonu** - Gerçek AI ile dinamik cevaplar
- 🎭 Farklı soru tiplerine özel yanıtlar
- ⚡ Next.js 14 App Router
- 🎨 Tailwind CSS ile modern ve responsive tasarım
- 📱 Mobil uyumlu
- 🔤 TypeScript ile tip güvenliği
- ⌨️ Enter tuşu ile mesaj gönderme
- 💬 Gerçek zamanlı yazma animasyonu
- 🔒 Güvenli API key yönetimi

## Kurulum

### 1. Bağımlılıkları Yükleyin

```bash
npm install
```

### 2. OpenAI API Key'inizi Ayarlayın

⚠️ **ÖNEMLİ GÜVENLİK UYARISI**: API key'inizi asla kod deposuna (git) commit etmeyin!

1. `.env.example` dosyasını `.env.local` olarak kopyalayın:
   ```bash
   cp .env.example .env.local
   ```

2. `.env.local` dosyasını açın ve OpenAI API key'inizi ekleyin:
   ```
   OPENAI_API_KEY=sk-proj-your-actual-key-here
   ```

3. OpenAI API key'inizi buradan alabilirsiniz: https://platform.openai.com/api-keys

### 3. Geliştirme Sunucusunu Başlatın

```bash
npm run dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

> **Not**: `.env.local` dosyası `.gitignore`'da olduğu için git'e commit edilmeyecektir. API key'iniz güvende!

## Komutlar

```bash
# Geliştirme modunda çalıştır
npm run dev

# Production build oluştur
npm run build

# Production sunucusunu başlat
npm start

# Lint kontrolü
npm run lint
```

## Proje Yapısı

```
kucumseyen-bot-nextjs/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts    # OpenAI API endpoint
│   ├── layout.tsx          # Ana layout
│   ├── page.tsx            # Ana sayfa (chat UI)
│   └── globals.css         # Global stiller
├── components/
│   ├── ChatMessage.tsx     # Mesaj bileşeni
│   └── TypingIndicator.tsx # Yazıyor animasyonu
├── lib/
│   └── bot.ts              # Bot mantığı (fallback)
├── .env.local              # OpenAI API key (git'e commit edilmez!)
├── .env.example            # API key şablonu
├── public/                 # Statik dosyalar
├── tailwind.config.ts      # Tailwind yapılandırması
├── tsconfig.json           # TypeScript yapılandırması
└── package.json            # Proje bağımlılıkları
```

## Teknolojiler

- **Next.js 14** - React framework
- **TypeScript** - Tip güvenliği
- **Tailwind CSS** - Utility-first CSS framework
- **OpenAI API** - GPT-4o-mini ile AI cevaplar
- **React Hooks** - Modern React state yönetimi

## Özelleştirme

### Bot Karakterini Değiştirmek

`app/api/chat/route.ts` dosyasındaki `SYSTEM_PROMPT` değişkenini düzenleyerek botun karakterini değiştirebilirsiniz:

```typescript
const SYSTEM_PROMPT = `Sen küçümseyen, alaycı ve laf sokan bir chatbotsun...`
```

### OpenAI Model ve Parametreleri

API route'unda model ve parametreleri değiştirebilirsiniz:

```typescript
const completion = await openai.chat.completions.create({
  model: 'gpt-4o-mini', // veya 'gpt-4', 'gpt-3.5-turbo'
  temperature: 1.2,     // 0-2 arası (yüksek = daha yaratıcı)
  max_tokens: 200,      // Maksimum cevap uzunluğu
})
```

### Stil Değişiklikleri

Tailwind CSS kullanıldığı için, `app/page.tsx` ve component dosyalarındaki className'leri değiştirerek stilleri özelleştirebilirsiniz.

## Deployment

### Vercel (Önerilen)

```bash
# Vercel CLI ile deploy
npm i -g vercel
vercel
```

⚠️ **Önemli**: Deploy ederken `OPENAI_API_KEY` environment variable'ını Vercel dashboard'dan eklemeyi unutmayın:

1. Vercel Dashboard > Project > Settings > Environment Variables
2. `OPENAI_API_KEY` ekleyin
3. Value olarak OpenAI API key'inizi girin

### Diğer Platformlar

Next.js uygulaması herhangi bir Node.js hosting platformunda çalışabilir:

- Netlify (Environment variables ekle)
- Railway (Environment variables ekle)
- Render (Environment variables ekle)
- AWS
- DigitalOcean

**Tüm platformlarda `OPENAI_API_KEY` environment variable'ını eklemeyi unutmayın!**

## Soru Örnekleri

Bot farklı soru tiplerine farklı şekillerde cevap verir:

- **Nasıl soruları**: "Nasıl pasta yapılır?"
- **Nedir soruları**: "Yapay zeka nedir?"
- **Neden soruları**: "Neden gökyüzü mavidir?"
- **Kim soruları**: "Einstein kimdir?"
- **Ne zaman soruları**: "Ne zaman programlama öğrensem?"
- **Nerede soruları**: "En yakın market nerede?"

## Geliştirme İpuçları

1. **Hot Reload**: Kod değişiklikleriniz otomatik olarak tarayıcıda güncellenir
2. **TypeScript**: Tip hataları IDE'nizde görünecektir
3. **Tailwind**: `className` içinde Tailwind utility class'larını kullanın
4. **Component Yapısı**: Yeni component'ler `components/` klasörüne ekleyin

## Performans

- 🤖 OpenAI GPT-4o-mini kullanımı (hızlı ve ekonomik)
- 🎨 Tailwind CSS ile optimize edilmiş CSS
- 📦 Next.js otomatik code splitting
- 🖼️ Otomatik image optimization (public klasöründeki görseller için)
- ⚡ API route'lar ile server-side processing

## Güvenlik

- 🔒 API key'ler `.env.local` dosyasında saklanır
- 🚫 `.env.local` dosyası `.gitignore`'da (git'e commit edilmez)
- ✅ Environment variable'lar sadece server-side kullanılır
- 🛡️ Client-side'da API key'e erişim yok

## Maliyet

OpenAI API kullanımı ücretlidir. GPT-4o-mini modeli kullanarak maliyetleri düşük tutuyoruz:

- **GPT-4o-mini**: ~$0.15 / 1M token (çok ucuz)
- **GPT-4**: ~$30 / 1M token (daha pahalı ama daha kaliteli)

Her chat mesajı ortalama 100-300 token tüketir.

## Uyarı ⚠️

Bu bot tamamen **eğlence amaçlıdır**. Gerçek bir müşteri hizmetleri veya bilgi verme amacıyla kullanılmamalıdır. Kullanıcılara karşı gerçekten küçümseyen bir tutum sergilemeyin! 😄

## Lisans

MIT License - İstediğiniz gibi kullanın, değiştirin, paylaşın!

## Katkıda Bulunma

Pull request'ler memnuniyetle karşılanır! Büyük değişiklikler için lütfen önce bir issue açın.

---

**Önemli Not**: Bu bot, insanları gerçekten küçümsemek için değil, komedi ve eğlence amaçlı tasarlanmıştır. Lütfen sorumlu kullanın! 🎭
