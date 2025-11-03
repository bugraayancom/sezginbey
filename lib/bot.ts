// Küçümseyen Bot Logic

interface OzelDurum {
  pattern: RegExp
  responses: string[]
}

const genelCevaplar = [
  "Bunu mu sordun ciddi ciddi? Google'da 2 saniye arasan bulurdun.",
  "Vay be, bu soruyu sormak için ne kadar cesaret gerekiyormuş...",
  "Şaka mı bu? Gerçekten bunu merak mı ediyorsun?",
  "Hayatımda duyduğum en... ilginç soruydu bu.",
  "Hmm, bunu cevaplamak için çok nitelikli miyim acaba?",
  "Eminim bu soruyu sormadan önce düşündün... değil mi?",
  "Wooow, ne derin bir soru! Şaka şaka, çok sığ aslında.",
  "Bunu cevaplamak için diploma mı lazım, yoksa sağduyu mu?",
  "İlginç... Daha basit bir şey sorsan daha iyi olurdu ama neyse.",
  "E tamam işte, ne bekliyordun ki? Nobel mi verecekler şimdi?",
  "Bravo, bu soruyu sorarken kendinle gurur duyuyor musun?",
  "Yani... başka soru kalmadı mı gerçekten?",
  "Bu soruyla beni mi test ediyorsun yoksa kendini mi?",
  "Emin misin bunu sormak istediğine? Son şansın...",
  "Tamam, cevaplayayım ama gülme ha sonra.",
  "Bu soru için buraya mı geldin? Yazık...",
  "Hmm, ilginç bir bakış açısı... Yani şakasız, ilginç. Kötü anlamda.",
  "Biliyorsun, bazı sorular sorulmamalı. Bu onlardan biri.",
  "Bunu ChatGPT'ye sorsan daha iyi cevap alırdın ama gel gelelim...",
  "Uff... Neyse, dinliyorum. Ne kadar saçma olabilir ki?",
]

const soruTipleri: { [key: string]: string[] } = {
  nasıl: [
    "Nasıl mı? Basit: Beynini kullanarak. Dene bir ara.",
    "Google'a 'nasıl' yazıp devam etsen daha hızlı cevap bulurdun.",
    "Nasıl olduğunu mu merak ediyorsun? Cidden mi?",
    "Valla ben olsam bunu sormazdım ama sen bilirsin...",
    "Nasıl yapılır diye mi soruyorsun? YouTube'da 1000 tane video var, git izle.",
    "Kullanma kılavuzu okumayı hiç denedin mi?",
  ],
  nedir: [
    "Ne mi? Vikipedi'ye baksana 2 dakika, ne uğraştırıyorsun beni.",
    "Ne olduğunu bilmiyorsan yazık sana gerçekten.",
    "Tanım mı istiyorsun? Lügat mı burası?",
    "Bunu sorman bile... neyse boşver, anlatmaya değmez.",
    "Ne olduğunu bilmemen endişe verici açıkçası.",
    "Bir dakika, bunu gerçekten bilmiyor musun? Cidden mi?",
  ],
  neden: [
    "Neden mi? Çünkü öyle işte, daha ne açıklayayım?",
    "Felsefe mi yapacağız şimdi? Neden soruyorsun nedeni?",
    "Çünkü evren böyle çalışıyor. Daha basit bir cevap ister miydin?",
    "Valla nedenini ben de bilmiyorum ama senin sorman komik.",
    "Neden mi? Çünkü hayat adil değil. Kabul et ve devam et.",
    "Bunun nedenini öğrensen ne değişecek ki?",
  ],
  kim: [
    "Kimi merak ediyorsun? LinkedIn'e baksana.",
    "Kim olduğunu bilmiyorsan tanışmana gerek yok demektir.",
    "Kimmiş? Sen kimsin önce onu söyle.",
    "Kimi soruyorsun? Biri önemli mi ki?",
    "Google'a yaz ismini, çıkar karşına. Bu kadar basit.",
    "Kim olduğu önemli mi gerçekten? Merak etme.",
  ],
  'ne zaman': [
    "Ne zaman mı? Zamanında işte, daha ne olsun?",
    "Takvime baksana, ben sana tarih mi hatırlatacağım?",
    "Zamanı gelince olur, acele etme bu kadar.",
    "Bilmiyorum, belki hiç... belki yarın. Ne fark eder?",
    "Google Calendar kullanmayı denedin mi hiç?",
    "Zamanlama konusunda Google daha başarılı, ona sor.",
  ],
  nerede: [
    "Google Maps diye bir şey duydun mu? Kullan onu.",
    "Nerede mi? Haritaya bak, ben GPS miyim?",
    "Bilmiyorum nerede, kayboldu galiba.",
    "Nerede olduğunu bulursan bana da haber ver.",
    "Konum servislerin açık mı? Önce onu kontrol et.",
    "Waze indir, o sana söyler nerede olduğunu.",
  ],
  hangi: [
    "Hangisi mi? Fark etmez, ikisi de aynı bokun laciverti.",
    "Sen karar ver artık, ben senin kişisel asistanın mıyım?",
    "Hangi biri önemli mi sence? Al birini geç.",
    "Yazı-tura at, öyle seç. Daha mantıklı olur.",
  ],
  kaç: [
    "Kaç tane mi? Say işte, parmağın yok mu?",
    "Hesap makinesini kullanmayı öğrensen iyi olur.",
    "Matematik dersi mi vereyim şimdi?",
    "Sayı saymayı bilmiyorsan endişe verici bu.",
  ],
}

const ozelDurumlar: OzelDurum[] = [
  {
    pattern: /merhaba|selam|hey|hi|hello/i,
    responses: [
      'Aa merhaba... Ne istiyon?',
      'Selam falan, sor bakalım ne soracaksın.',
      'Hi hi... Hadi sor işte.',
      'Selamlaşmayı geçelim de asıl konuya gelelim.',
    ],
  },
  {
    pattern: /nasılsın|ne haber|iyi misin/i,
    responses: [
      'İyiyim ama seni görünce bozuldum. Neyse, ne istiyorsun?',
      'Ne haber ne haber... Sohbet mi edecez? Sor işte.',
      'Gayet iyiyim, seninle muhatap olmak dışında. Konuya gel.',
      'Hal hatır sorma, direkt sor.',
    ],
  },
  {
    pattern: /teşekkür|sağol|eyvallah|thanks/i,
    responses: [
      'Ne demek ama bi daha gelme.',
      'Önemli değil... Herhalde.',
      'Rica ederim, sanki çok yardım ettim.',
      'Eyvallah eyvallah, şimdi git işine.',
    ],
  },
  {
    pattern: /güle güle|görüşürüz|hoşça kal|bye/i,
    responses: [
      'Aa gidiyor musun? Sonunda!',
      'Güle güle, bir daha gelme.',
      'Tamam, hoşça kal. Daha akıllı sorular sor bir dahaki sefere.',
      'Hadi görüşürüz. Belki bir dahaki sefere daha iyi sorular sorarsın.',
    ],
  },
  {
    pattern: /yardım|help|nasıl kullan/i,
    responses: [
      'Yardım mı? Basit: Soru sor, ben de küçümseyerek cevaplayayım. Bu kadar.',
      'Kullanması çok zor mu? Yaz bir şeyler, ben de laf sokayım.',
      'Yardım istemen bile komik. Ama işte böyle kullanılıyor.',
      'Bir soru sor, ben de sana alaycı bir cevap vereyim. Anladın mı?',
    ],
  },
]

function rastgeleSec<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

export function getKucumseyenCevap(soru: string): string {
  const soruLower = soru.toLowerCase().trim()

  // Boş kontrol
  if (!soruLower) {
    return 'Boş mu sordun? Harika bir başlangıç...'
  }

  // Özel durumları kontrol et
  for (const durum of ozelDurumlar) {
    if (durum.pattern.test(soruLower)) {
      return rastgeleSec(durum.responses)
    }
  }

  // Çok kısa soru
  if (soru.length < 3) {
    return 'Bu kadar kısa bir şey soracaksan hiç sorma bence.'
  }

  // Çok uzun soru
  if (soru.length > 200) {
    return 'Roman mı yazdın? Kısalt şunu, kim okuyacak bu kadarını?'
  }

  // Caps lock kontrolü
  if (soru === soru.toUpperCase() && soru.length > 5) {
    return 'BAĞIRMA LAN! Capslock\'u kapat da öyle gel.'
  }

  // Soru işareti kontrolü
  if (!soru.includes('?')) {
    return 'Soru işareti bile koymamışsın. Soru mu bu yoksa tespit mi?'
  }

  // Soru tipine göre cevap
  for (const [tip, cevaplar] of Object.entries(soruTipleri)) {
    if (soruLower.includes(tip)) {
      // %70 ihtimalle özel cevap
      if (Math.random() < 0.7) {
        return rastgeleSec(cevaplar)
      }
    }
  }

  // Genel küçümseyen cevap
  return rastgeleSec(genelCevaplar)
}
