# feza-kayip-isiklar (Feza ve Pırıl: Kayıp Işıklar)

Bütün Feza oyunlarının kuralları `../.claude/CLAUDE.md` dosyasındadır. Bu oyun 25 Aralık 2026'da sıfırdan yapıldı; eski sürümün kodu ve görünüşü kullanılmaz.

## Ebeveynin istekleri (değişmez)
- Feza'ya uygun bir **Diablo benzeri**: gez, vur, ganimet topla, tak, dev rakibi yen. **Yetenek ağacı YOK, puan dağıtma YOK, mini oyun YOK.**
- **Üç sınıf var:** savaşçı (yakın), büyücü (uzak), karma (kılıç + değnek). Her birinin üç ayrı yeteneği; düğmeye basmak keyif olmalı. Seçim ekranı oyun HER AÇILDIĞINDA, Oyna'ya (ya da haritaya) basınca gelir (`OYUN.oyna` → `HIKAYE.secim`); oyunun İÇİNDE değiştirme düğmesi yok, yalnız o kahramanın eşyası görünür ve düşer. Her kahramanın takımı ayrı saklanır.
- **Eşya az ama anlamlı:** bölüm başına 5-6; çöplük olmasın. Aynı eşya bir daha çıkmaz (yerine yıldız tozu); her eşya görünür ve bir iş yapar. Yeni silah öncekinden en az %20 güçlü ve farklı vurur. Büyü taşı üç yeteneği birden değiştirir.
- **Yer işaretleri yumuşak:** zemin altından görünen, ince ışıltılı kenar. Düz boya gibi dolu parlak alan, kalın kenar YASAK (yetenek efektlerinde de).
- **Söz dili (5 yaş):** sözlerde "öldürmek", "düşman", "silah" gibi sözler YOK; "yendin", "yaramaz", "dost oldu" gibi söyle. README de böyle.
- **Işın kılıcı YOK.** Çok süslü tahta kılıçlar, sopalar, asalar.
- Feza'nın kendisinin kullanabildiği bir **çanta** (iri resimler, yazısız).
- **Dev rakipler oyunun en önemli yeri:** her birinin fikri bambaşka, komik, yaratıcı; yenilince dost olur.
- **Bölüm başına en çok BİR yol arkadaşı:** orman Pırıl, koy Bilbo, ocak Baba, gok Kartal, kor Hala, kale Pırıl. Yüzleri ve tüyleri değişmez.
- **Zorluk:** "ne çok zor olsun ve Feza sıkılsın, ne de kendi kendine bir şey yapmadan kazanılsın." Hafif zor; görünmeden uyarlanır, ceza yok. Yol arkadaşı hiçbir yaramazı kendisi bitirmez.
- Büyülü bir hikâye: ejderhalar, büyüler, yumurta. Kan, ölüm, korkunç yüz yok.
- **Dövüş kesintisiz akar:** ağır çekim YOK, vuruşta donma YOK; yaramaz sıradan vuruşta takılıp kalmaz (ezilme, parlama, hafif itilme yeter). Tek istisna devin son yenilişi (0,25 sn).
- **Mini harita** sağ üstte, BÜYÜK, net ve UZAKTAN gösterir (`minimap.js`; 1194×834'te ~288 px, Feza'nın çevresinde 30 birim). Yakınlaştırma, küçültme. Portre ve haritadaki yüz seçilen kahramandır. Seçim ekranında üç kahraman birbirine değmez.
- **Vurdukça yerden bir şey ÇIKMAZ** (sarmaşık, yaprak, kristal, saplanan kılıç, taş diken): ebeveyn istemedi (`silah.js` `YERDEN`). Yetenek düğmelerinin büyük efektleri kalır.
- **Sabit açılı kamera**, hiç dönmez; yüksekten bakar (51°, 10,4 birim). Ekranda yazı yok (oyunun adı ve rakam dışında): Feza okuma bilmiyor.
- Görünüş futbol ve uzay oyunlarımızın dilinde; iPad Pro M1'de akıcı.
- İşaretler: altın halka = buraya · yumuşak turuncu-kırmızı yer ışığı = kaç · pembe kalp = can/dost · altın parıltı = değerli.

## Denge hedefleri (ölçen: `deneme/denge.py`; sayılar `zorluk.js`, `yetenek.js`, bölüm ve dev tanımları)
- `oto=dur` (hiçbir şey yapmayan) hiçbir alanı bitirememeli; `oto=rastgele` süresi `cocuk`un en az 1,8 katı.
- `oto=cocuk` bölümde kaç kez düşer: orman 0-1, koy ve ocak 0-2, gok, kor, kale 1-2. Devde yaklaşık 1 (orman ,7; kale 1,3).
- Üç sınıf aynı bölümü ±%15 sürede bitirsin. Olaysız süre en çok 10 sn. Küçük yaratık yaklaşık 3 vuruş.
- İki eşya arası en az 40 sn, ilk eşya ilk 45 sn içinde. Yetenek, dev kuralını bozmaz: zayıf an dışında canını eksiltmez.
Bunlar hedeftir; değişiklikten sonra ölçüp doğrula.

## Dosya haritası
- `index.html` perde ve ilk dosyalar · `src/yukle.js` yüklenecek dosyaların sırası (yeni dosya buraya) · `src/cekirdek.js` döngü, bayraklar, açılış.
- Akış: `oyun.js`, `bolum.js`, `giris.js`, `secim.js` (kahraman seçimi), `harita.js`, `hikaye.js`, `toren.js`, `yumurta.js`, `kayit.js` (kayıt: `fezaKayip3`).
- Diyarlar: `bolum_<ad>.js` (yerleşim, akış) + `dekor_<ad>.js` (biçimler); ad: orman koy ocak gok kor kale. Ortak: `dunya.js`, `zemin.js`, `dekor.js`, `sekil.js`.
- Devler: `dev.js` ortak; `dev_<ad>.js` ve `dev_<ad>_2.js`: virak kabuk takir ucurtma harli hokus.
- Düşmanlar: `dusman.js` ortak, `dus_<ad>.js`. Savaş: `savas.js`, `silah.js`, `buyu.js`, `sinif.js` (üç sınıf, düğmeler, bekleme), `yetenek.js` (dokuz yetenek), `oyuncu.js`, `yoldas.js`, `zorluk.js`.
- Eşya: `esya.js`, `ganimet.js`, `canta.js`, `giysi.js`, `donanim.js`.
- Karakterler: `kar_<ad>.js`, `iskelet.js`, `hareket_*.js`; gövdeler `model/`. Görüntü: `goruntu.js`, `kamera.js`, `efekt.js`, `isaret.js`, `hiz.js`. Arayüz: `arayuz.js`, `ikon.js` ve kökteki `.css` dosyaları.
- Ses: `sozler.js` (bütün sözler; TEK kaynak) → `python gen_voice.py` → `sesler/anlatici.js`. Müzik ve efektler `muzik/` (`muzik/uretim/` yalnız üretim malzemesi).
- `HAZIR_*.md` çalışma notları, `deneme/`, `uretim/`: GitHub'a gitmez.

## Deneme bayrakları (adresin sonuna)
`?sessiz` (testte HER ZAMAN; kayıt yalnız bellekte) · `&sw0` internetsiz kopyayı kapatır · `&bolum=orman&atla` doğrudan diyar · `&alan=a3` · `&dev&evre=2` doğrudan dev · `&kademe=1..3` · `&zor=-2..3` · `&seviye=N` · `&sinif=savasci|buyucu|karma` · `&esya=kod,kod` · `&acikhepsi` · `&oto=cocuk|iyi|rastgele|dur` kendi oynar · `&tohum=N` · `&hiz=N` · `&ipad` / `&pc` · `&canta` `&harita` `&toren` `&hikaye=acilis`.
Sayfadan: `KAYIP.bilgi()` (hatalar, eksik dosyalar, çizim sayısı), `KAYIP.kos(sn)` çizmeden ilerletir.

## Yayın
- Her değişiklikten sonra `python3 tools/sw_uret.py` (`yayinla.command` kendisi çalıştırır): dosya listesini ve sürüm damgasını yazar. Damga değişmezse iPad yeni dosyaları almaz.
- Önbellek öneki `feza-kayip-isiklar-`; yalnız bu önek silinir, öteki oyunlara dokunulmaz.
- GitHub'a **yalnız ebeveyn "gönder" deyince**; commit mesajının sonunda Codex ve Claude ortak yazar satırları.
