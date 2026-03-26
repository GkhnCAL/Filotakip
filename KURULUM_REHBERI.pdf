# FİLOTAKİP — Ücretsiz Web Sunucusuna Kurulum Rehberi
## Railway.app ile Her Yerden Erişim

---

## 📋 GEREKSİNİMLER
- Bir e-posta adresi (GitHub hesabı olursa daha kolay)
- Bu klasördeki dosyalar

---

## ADIM 1 — GitHub'a Yükle (5 dakika)

1. **https://github.com** adresine gidin
2. Hesap yoksa ücretsiz açın
3. Sağ üstte **"+"** → **"New repository"**
4. İsim: `filotakip` → **"Create repository"**
5. Sayfada çıkan şu komutu kopyalayın:
   ```
   git init
   git add .
   git commit -m "ilk yükleme"
   git branch -M main
   git remote add origin https://github.com/KULLANICIADINIZ/filotakip.git
   git push -u origin main
   ```
6. Bu `filotakip-server` klasöründe terminal açıp komutu çalıştırın

---

## ADIM 2 — Railway'e Deploy Et (10 dakika)

1. **https://railway.app** adresine gidin
2. **"Start a New Project"** → **"Deploy from GitHub repo"**
3. GitHub hesabınıza bağlanın
4. `filotakip` reposunu seçin
5. Railway otomatik algılar ve deployment başlar ⚡

---

## ADIM 3 — Veritabanı Ekle

1. Railway projenizde **"+ New"** → **"Database"** → **"PostgreSQL"**
2. Veritabanı oluşturulur (1 dakika)
3. Sol menüden **"filotakip"** servisinize tıklayın
4. **"Variables"** sekmesi → **"Add Variable"**:
   ```
   JWT_SECRET = filotakip-acipayam-gizli-anahtar-2024
   NODE_ENV = production
   ```
5. PostgreSQL servisi → **"Connect"** → `DATABASE_URL` değerini kopyalayıp
   filotakip servisine ekleyin (Railway bunu otomatik yapıyor olabilir)

---

## ADIM 4 — URL Alın

1. Sol menü → filotakip servisi → **"Settings"**
2. **"Public Networking"** → **"Generate Domain"**
3. Adresiniz hazır: `https://filotakip-xxx.up.railway.app`

Bu adresi paylaşın → herkes her yerden açabilir! 🎉

---

## ADIM 5 — Mevcut Verileri Aktar

Şu an localStorage'daki verilerinizi sunucuya aktarmak için:

1. Eski HTML dosyasını tarayıcıda açın
2. F12 → Konsol → şunu yapıştırın:
   ```javascript
   const data = {
     araclar: JSON.parse(localStorage.getItem('ft_araclar') || '[]'),
     masraflar: JSON.parse(localStorage.getItem('ft_masraflar') || '[]'),
     arizalar: JSON.parse(localStorage.getItem('ft_arizalar') || '[]'),
     bakimlar: JSON.parse(localStorage.getItem('ft_bakimlar') || '[]')
   };
   console.log(JSON.stringify(data));
   ```
3. Çıkan JSON'u kopyalayın
4. Yeni Railway URL'inde giriş yapın → **Ayarlar** → **"Veri Aktar"** butonuna tıklayın

---

## 🔑 Giriş Bilgileri
```
Admin Şifre:    acipayam2024
İzleyici Şifre: filo2024
```

---

## ⚠️ ÖNEMLİ NOTLAR

**Ücretsiz plan limitleri:**
- Railway ücretsiz planda ayda 500 saat çalışma süresi verir
- 5 kişi 8 saat/gün kullanırsa = ~4.200 saat → ücretli plana geçmeniz gerekir
- Aylık 5$ plan = **sınırsız** çalışma süresi

**Veriler güvende mi?**
- Railway PostgreSQL'de saklanan veriler otomatik yedeklenir
- Sunucu kapansa bile veriler kaybolmaz

**Telefonda nasıl açılır?**
- Railway URL'ini telefonun tarayıcısında açın
- Chrome: Menü → "Ana ekrana ekle" → PWA olarak çalışır

---

## 🆘 SORUN MI YAŞIYORSUNUZ?

Railway deploy başarısız olursa:
1. Railway dashboard → **"Deployments"** → **"View Logs"**
2. Hata mesajını okuyun veya buraya bildirin

Yaygın sorunlar:
- `DATABASE_URL bulunamadı` → PostgreSQL eklemediniz, Adım 3'ü tekrar yapın
- `Port hatası` → Otomatik çözülür, yeniden deploy'u tetikleyin
