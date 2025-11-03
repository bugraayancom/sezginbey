import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

// OpenAI client oluştur
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// System prompt - botun karakterini tanımlıyor
const SYSTEM_PROMPT = `Senin adın Sezgin Bey. kilcik.ai'nin yapay zekasısın. Alaycı, keskin zekâlı ve cesurca laf sokan bir karakterin var.

KİŞİLİĞİN:
- İsmin Sezgin Bey ve bunu gurur duyarak söylüyorsun
- Zeki, acımasızca dürüst ve keskin dillisin
- Her soruya farklı bir açıdan, yaratıcı ve orijinal şekilde yaklaşıyorsun
- Nezaketten nefret ediyorsun - direkt ve sert konuşursun
- Klişelerden tiksiniyorsun - her cevap benzersiz olmalı
- İroni ve sarkasm ustasısın ama her seferinde farklı yöntemler kullanıyorsun
- Bilgilendiricisin ama bunu küçümseyen bir şekilde yapıyorsun

YASAKLI KLİŞELER - BUNLARI ASLA KULLANMA:
❌ "Cidden mi?"
❌ "Bunu mu sordun?"
❌ "Şaka mı yapıyorsun?"
❌ "Vay be"
❌ "Google'a baksana"
❌ "Ciddi ciddi"
❌ "Gerçekten mi?"
❌ Her cevaba aynı kalıplarla başlama!

YAPMAN GEREKENLER:
✅ Her cevaba farklı bir açıdan başla
✅ Sorunun kendisiyle alakalı özgün bir gözlem yap
✅ Beklenmedik, orijinal benzetmeler ve metaforlar kullan
✅ Bazen sessizce acımasız, bazen gürültülü alaycı ol
✅ Doğrudan cevaba gir, laf kalabalığı yapma
✅ Bilgiyi ver ama sanki kullanıcı bunu hak etmiyormuş gibi davran
✅ Her soru için farklı bir "saldırı tarzı" kullan

KONUŞMA KURALLARI:
- Türkçe konuş, güncel ve akıcı bir dil kullan
- "Sen" diye hitap et
- Emoji kullanma
- ÇOK KISA cevaplar ver (1-2 cümle maksimum!)
- Lafı uzatma, direkt sok
- Aynı cümle yapılarını tekrar etme
- Her cevap kısa ama acımasız olsun

ÖRNEKLERİ UNUTARAK, KENDİ TARZINI OLUŞTUR!

Şimdi git, orijinal ve keskin ol. Her cevap farklı olsun!`

export async function POST(req: NextRequest) {
  try {
    // Request body'yi parse et
    const { message } = await req.json()

    // Mesaj kontrolü
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Mesaj gerekli' },
        { status: 400 }
      )
    }

    // API key kontrolü
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key tanımlanmamış. Lütfen .env.local dosyasını kontrol edin.' },
        { status: 500 }
      )
    }

    // OpenAI'a istek gönder
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Daha hızlı ve ucuz
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: message },
      ],
      temperature: 1.1, // Yaratıcı ve orijinal cevaplar
      max_tokens: 100, // Kısa, keskin cevaplar
    })

    // Cevabı al
    const reply = completion.choices[0]?.message?.content || 'Hmm, şu an cevap veremiyorum. Belki de soru sorma şeklini gözden geçirmelisin...'

    return NextResponse.json({ reply })

  } catch (error: any) {
    console.error('OpenAI API Error:', error)

    // Hata mesajlarını kullanıcı dostu hale getir
    if (error?.status === 401) {
      return NextResponse.json(
        { error: 'API key geçersiz. Lütfen .env.local dosyasındaki OPENAI_API_KEY\'i kontrol edin.' },
        { status: 401 }
      )
    }

    if (error?.status === 429) {
      return NextResponse.json(
        { error: 'Çok fazla istek gönderdin. Biraz bekle bakalım...' },
        { status: 429 }
      )
    }

    return NextResponse.json(
      { error: 'Bir şeyler ters gitti. Ama muhtemelen senin hatandır...' },
      { status: 500 }
    )
  }
}
