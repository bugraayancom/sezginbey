# 🚀 Hızlı Kurulum Rehberi

Bu belge, Küçümseyen Bot'u çalıştırmak için adım adım kurulum talimatlarını içerir.

## ⚠️ HEMEN YAPMANIZ GEREKEN

Eğer buraya OpenAI API anahtarınızı yapıştırdıysanız:

1. **ACİLEN** OpenAI Dashboard'a gidin: https://platform.openai.com/api-keys
2. Bu anahtarı **İPTAL EDİN** (Revoke button)
3. Yeni bir anahtar oluşturun
4. **ASLA** bu anahtarı hiçbir yere tekrar yapıştırmayın

---

## 📋 Gereksinimler

- Node.js 18.0 veya üzeri
- npm veya yarn
- OpenAI API hesabı ve API key

---

## 🔧 Adım Adım Kurulum

### 1. Proje Dizinine Gidin

```bash
cd kucumseyen-bot-nextjs
```

### 2. API Key'inizi Ayarlayın

**Seçenek A: Manuel (Tavsiye Edilir)**

1. Proje dizininde `.env.local` dosyasını açın
2. `your_api_key_here` yazan yeri kendi OpenAI API key'inizle değiştirin:
   ```
   OPENAI_API_KEY=sk-proj-YOUR-ACTUAL-KEY-HERE
   ```
3. Dosyayı kaydedin

**Seçenek B: Terminal ile**

```bash
# .env.local dosyasını düzenleyin
nano .env.local

# veya VS Code ile açın
code .env.local
```

### 3. Sunucuyu Başlatın

Sunucu zaten çalışıyor! 🎉

Tarayıcınızda şu adresi açın: **http://localhost:3004**

---

## ✅ Test Etme

1. Tarayıcıda **http://localhost:3004** adresini açın
2. Chat kutusuna bir şeyler yazın (örn: "Merhaba")
3. Bot küçümseyen bir cevap verirse ✅ HER ŞEY ÇALIŞIYOR!

---

## 🐛 Sorun Giderme

### Hata: "OpenAI API key tanımlanmamış"

**Çözüm:**
- `.env.local` dosyasını kontrol edin
- `OPENAI_API_KEY=` satırının doğru olduğundan emin olun
- Sunucuyu yeniden başlatın: `npm run dev`

### Hata: "API key geçersiz"

**Çözüm:**
- OpenAI API key'inizin doğru olduğunu kontrol edin
- https://platform.openai.com/api-keys adresinden key'inizi kontrol edin
- Yeni bir key oluşturun ve tekrar deneyin

### Hata: "Çok fazla istek"

**Çözüm:**
- OpenAI API rate limit'ine ulaştınız
- Birkaç dakika bekleyin
- OpenAI Dashboard'dan rate limit'inizi kontrol edin

### Sunucu açılmıyor

**Çözüm:**
```bash
# Mevcut sunucuyu durdurun
# Ctrl+C veya:
pkill -f "next dev"

# Yeniden başlatın
npm run dev
```

---

## 💡 Kullanım İpuçları

### 1. API Maliyetlerini Kontrol Edin

OpenAI Dashboard: https://platform.openai.com/usage

### 2. Model Değiştirme

Daha ucuz veya daha kaliteli model kullanmak için `app/api/chat/route.ts` dosyasını düzenleyin:

```typescript
model: 'gpt-4o-mini',  // En ucuz ve hızlı
// model: 'gpt-4',      // En kaliteli ama pahalı
```

### 3. Cevap Uzunluğunu Değiştirme

`app/api/chat/route.ts` dosyasında:

```typescript
max_tokens: 200,  // Daha kısa cevaplar için küçült
                  // Daha uzun cevaplar için artır
```

---

## 🎨 Özelleştirme

### Bot Karakterini Değiştir

`app/api/chat/route.ts` dosyasındaki `SYSTEM_PROMPT` değişkenini düzenleyin.

### Renkleri Değiştir

`app/page.tsx` ve `app/globals.css` dosyalarındaki Tailwind class'larını düzenleyin.

---

## 📚 Daha Fazla Bilgi

Detaylı dokümantasyon için `README.md` dosyasına bakın.

---

## 🆘 Yardım

Sorun yaşıyorsanız:

1. `.env.local` dosyasını kontrol edin
2. Tarayıcı console'unu açın (F12)
3. Terminal'deki hata mesajlarını okuyun
4. README.md dosyasına bakın

---

**Başarılar! 🎉**
