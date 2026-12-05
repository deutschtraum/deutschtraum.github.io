# Deutschtraum — yeni sürüm

Derleme gerektirmeyen statik site: `index.html`, `app.js` (uygulama), `data.js` (tüm içerik: 54 ünite; content/genisleme.js ile 60 ünite, kelimeler, alıştırmalar, diyaloglar, videolar, sınavlar).

## GitHub'a yükleme
1. Eski repoyu yedeklemek için önce bir dal açın (ör. `eski-surum`).
2. `main` dalındaki eski dosyaları silin, bu klasördeki her şeyi (gizli `.github` ve `.nojekyll` dahil) repo köküne koyun.
3. Commit + push. GitHub Actions siteyi birkaç dakika içinde yayına alır.
4. Repo Ayarları → Pages → Source: **GitHub Actions** seçili olmalı.

## İçerik düzenleme
Tüm metinler `data.js` içinde. Eski `src/data/*.ts` dosyalarından otomatik üretildi.
İlerleme (tamamlanan üniteler, XP, kelime tekrarları) kullanıcının kendi tarayıcısında saklanır.
