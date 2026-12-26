#!/usr/bin/env python3
"""Feza'nın Kayıp Işıkları – src/sozler.js içindeki anlatıcı sözlerini kaydeder → sesler/anlatici.js (her yerde gereken sözler + bütün sözlerin süresi) ve sesler/anlatici_<diyar>.js, sesler/anlatici_masal.js (gerekince iner). mp3, base64; file:// altında da çalışır.

YÖNTEM: bilgisayarda çalışan açık model; hiçbir metin internete gitmez. Ses, Dinozor Vadisi, Meyve Şöleni, Pırıl'ın Uçuş Okulu ve Feza Uzay'daki anlatıcının AYNISIDIR.
  Model : openbmb/VoxCPM2 (Apache-2.0)
  Ses   : sesler/.anlatici_ornek.flac — gerçek kimseye ait değil; modele yazılı tarifle ("sıcak, doğal, genç kadın sesi") ürettirildi.
  Seçim : her söz DENEME kez (hiçbiri tutmazsa 3 katına dek) üretilir; Whisper geri yazar, harfi harfine tutmayan elenir; kalanlardan doğallık puanı (DistillMOS),
          hızı ve perdesi en iyi olan alınır. Hiçbiri tutmazsa söz KAYDEDİLMEZ, uyarı çıkar.
  Son   : baş/son sessizliği kırpılır, -17 LUFS, tepe en çok -1,5 dB, 24 kHz mono 40k mp3.

Çalıştır:  python gen_voice.py                    yalnız yeni/değişen sözler
           python gen_voice.py --liste            listele (YENİ = henüz kaydedilmemiş)
           python gen_voice.py --yalniz=mese_gel,ov2   bunları yeniden kaydet
           TOHUM=5000 DENEME=6 python gen_voice.py --yalniz=...   başka okuyuş arar
           python gen_voice.py --paketle          kayıtlardan paket dosyalarını yeniden yazar
           python gen_voice.py --parca=1/2         işi iki pencereye böler (2/2 öteki yarısı)
           python gen_voice.py --denetle          paketteki SON kayıtları ölç ve Whisper ile yeniden yazdır
Modeller ve Python ortamı (yalnız okunur): DINO_SES ortam değişkeni, yoksa <kullanıcı>/dino-atolye/ses_tts (kurulumu Dinozor Vadisi/gen_voice.py başında).
Denemelerin yazıldığı yer: KAYIP_SES, yoksa <kullanıcı>/safak-atolye/gecici/ses/ham (seçilen kayıtlar altındaki son/ klasöründe)
Kural: "Aa", "Oo" gibi kısaltmaya benzeyen sözcük, İngilizce sözcük, üzen ya da azarlayan söz yok. Anahtarların sonundaki sayı: aynı anın çeşitleri."""
import base64, json, os, re, subprocess, sys, time
sys.dont_write_bytecode = True
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass

ROOT = os.path.dirname(os.path.abspath(__file__))
def _soz():
    s = open(os.path.join(ROOT, "src", "sozler.js"), encoding="utf-8").read(); s = s[s.index("window.SOZLER"):]; return json.loads(s[s.index("{"):s.rindex("}") + 1])
SOZ = _soz()
OKUNUS = [(r"\bFeza\b", "Fezâ"), (r"Zümrüdüanka", "Zümrüdü Anka")]   # uzatma işareti olmazsa model "Feyza" okuyor
OUT = os.path.join(ROOT, "sesler"); PAKET = os.path.join(OUT, "anlatici.js")
EV = os.path.expanduser("~"); ATOLYE = os.environ.get("DINO_SES") or os.path.join(EV, "dino-atolye", "ses_tts")
HAM = os.environ.get("KAYIP_SES") or os.path.join(EV, "safak-atolye", "gecici", "ses", "ham")
SON = os.path.join(HAM, "son")
DIYAR = {"orman": "mese", "batik": "ada", "bozkir": "yelhan", "dagalti": "gumgum", "buz": "karhan", "bulut": "vuu", "kitap": "yele", "vadi": "alaz", "kaf": "anka", "tepe": "ulu"}
ORNEK = os.path.join(OUT, ".anlatici_ornek.flac")
ORNEK_METIN = "Merhaba! Bugün seninle birlikte kocaman bir ormana gidiyoruz. Bak bakalım, orada kimler varmış? Hadi, elimi tut, hiç korkma!"
DENEME, YETER, ESIK, COKIYI, LUFS = int(os.environ.get("DENEME", 3)), 1, 3.4, 3.8, -17.0   # ESIK üstü YETER kayıt ya da COKIYI üstü tek kayıt çıkınca durur; puan hızlı okumayı ağır cezalandırır: 5 yaş için hece/sn 5,5 civarı


def okunus(t):
    for a, b in OKUNUS: t = re.sub(a, b, t)
    return t
def sayi(n):
    if n >= 1000: return (sayi(n // 1000) if n >= 2000 else "") + "bin" + (sayi(n % 1000) if n % 1000 else "")
    if n >= 100: return (sayi(n // 100) if n >= 200 else "") + "yüz" + (sayi(n % 100) if n % 100 else "")
    return "sıfır" if not n else ("", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan")[n // 10] + ("", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz")[n % 10]
def harfler(s):
    s = re.sub(r"\d+", lambda m: sayi(int(m[0])), s.replace("1.000", "1000").replace("1.000.000", "bir milyon"))   # Whisper sayıyı rakamla yazabilir
    s = s.replace("İşık", "Işık").replace("I", "ı").replace("İ", "i").lower().replace("â", "a").replace("î", "i").replace("haydi", "hadi").replace("asteroid", "asteroit").replace("phobos", "fobos").replace("daymos", "deimos"); s = re.sub(r"\bgo+a?l\b", "gol", s); s = re.sub(r"\b(shoot|shot|shut)( check| çek)\b", "şut çek", s)   # "Goool" uzatması yazımda serbest; "şut çek" İngilizce yazılabiliyor
   
    s = s.replace("zümrüt'ü", "zümrüdü").replace("zümrütü", "zümrüdü").replace("zümrüt ü", "zümrüdü")
    return re.sub(r"(.)\1+", r"\1", re.sub(r"[^a-zçğıöşü]", "", s))   # "Gümm", "Vuu", "Şşt": uzatma yazımda serbest
def tutar(t, k): return harfler(t) == harfler(SOZ[k])
def bolum(k):
    """sözün paketi: '' (her yerde gereken), diyar adı ya da 'masal'. anlatici.js'deki paketi() ile AYNI kural."""
    b = k.split("_")[0]
    for d, dev in DIYAR.items():
        if "_" in k and b in (d, dev): return d
    return "masal" if re.match(r"(ucus|kanat|son|sabah)\d$", k) else ""
def dosya(b): return PAKET if not b else os.path.join(OUT, f"anlatici_{b}.js")
def oku():
    P = {}
    for b in ["", *DIYAR, "masal"]:
        try: s = open(dosya(b), encoding="utf-8").read(); s = s[s.index("/*SES*/") + 7:]; P.update(json.loads(s[:s.rindex("/*SON*/")]))
        except Exception: pass
    if os.path.isdir(SON):   # yeni kayıtlar paketin önüne geçer
        for f in os.listdir(SON):
            if f.endswith(".json"):
                try: P[f[:-5]] = json.load(open(os.path.join(SON, f), encoding="utf-8"))
                except Exception: pass
    return P
def degistir(y, s):
    g = f"{y}.yeni{os.getpid()}"
    with open(g, "w", encoding="utf-8", newline="\n") as f: f.write(s)
    for i in range(40):   # oyun o an dosyayı okuyorsa Windows değiştirmeye izin vermez: biraz bekle
        try: return os.replace(g, y)
        except PermissionError: time.sleep(.25)
    raise SystemExit(y + " kilitli, yazılamadı")
def yaz(P):
    P = {k: P[k] for k in SOZ if k in P and P[k]["m"] == SOZ[k]}; top = 0
    for b in ["", *DIYAR, "masal"]:
        L = [k for k in P if bolum(k) == b]
        s = "/* gen_voice.py yazar; elle değiştirme. Anlatıcı cümleleri: b mp3 (base64), s süre (sn), m metin. */\n"
        if not b: s += "window.SES_SURE = " + json.dumps({k: P[k]["s"] for k in P}, separators=(",", ":")) + ";\n"
        s += "window.SES_ANLATICI = Object.assign(window.SES_ANLATICI || {}, /*SES*/{\n" + ",\n".join(f'"{k}": ' + json.dumps(P[k], ensure_ascii=False) for k in L) + "\n}/*SON*/);\n"
        if b: s += f'(window.SES_PAKET = window.SES_PAKET || {{}}).{b} = 1;\n'
        degistir(dosya(b), s); top += len(s); print(f"  {os.path.basename(dosya(b)):24} {len(L):3} söz {len(s) / 1e6:.2f} MB")
    print(f"toplam {len(P)}/{len(SOZ)} söz, {top / 1e6:.2f} MB")
def ff():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()
def kes(x, sr, esik=-42, bas=0.04, son=0.12):
    import numpy as np
    n = int(sr * 0.01); e = np.array([np.sqrt(np.mean(x[i:i + n] ** 2) + 1e-12) for i in range(0, len(x) - n, n)])
    s = np.where(20 * np.log10(e / (e.max() + 1e-9) + 1e-9) > esik)[0]
    return x[max(0, int((s[0] * 0.01 - bas) * sr)):min(len(x), int(((s[-1] + 1) * 0.01 + son) * sr))].copy()
def olc_lufs(x, sr):
    import numpy as np, pyloudnorm as pyln
    return float(pyln.Meter(sr, block_size=0.4).integrated_loudness(np.pad(x, int(sr * 0.25))))
def duzey(x, sr):
    import numpy as np
    from scipy.ndimage import minimum_filter1d, uniform_filter1d
    x = x - x.mean(); lim, n = 10 ** (-1.5 / 20), int(sr * 0.005) | 1
    for _ in range(4):
        x = x * 10 ** ((LUFS - olc_lufs(x, sr)) / 20); x = x * uniform_filter1d(minimum_filter1d(np.minimum(1, lim / np.maximum(np.abs(x), 1e-9)), 2 * n + 1), n)
    a, b = int(sr * 0.008), int(sr * 0.05); x[:a] *= np.linspace(0, 1, a); x[-b:] *= np.linspace(1, 0, b); return x
def mp3(wav, k):
    import librosa, soundfile as sf
    x, sr = librosa.load(wav, sr=48000, mono=True); x = duzey(kes(x, sr), sr); ara, h = os.path.join(HAM, k + ".ara.wav"), os.path.join(HAM, k + ".mp3")
    sf.write(ara, x, sr); subprocess.run([ff(), "-y", "-loglevel", "error", "-i", ara, "-ar", "24000", "-ac", "1", "-b:a", "40k", h], check=True)
    return {"b": base64.b64encode(open(h, "rb").read()).decode(), "s": round(len(x) / sr, 2), "m": SOZ[k]}


class Kulak:
    """geri yazma + doğallık + perde"""
    def __init__(s):
        os.environ["TORCH_FORCE_WEIGHTS_ONLY_LOAD"] = "1"
        import torch, distillmos
        from transformers import WhisperForConditionalGeneration, WhisperProcessor
        y = os.path.join(ATOLYE, "m", "whisper")
        if not any(f.endswith(".safetensors") for f in os.listdir(y)): y += "_turbo"   # büyük modelin ağırlığı yoksa large-v3-turbo
        s.pr = WhisperProcessor.from_pretrained(y)
        s.wh = WhisperForConditionalGeneration.from_pretrained(y, dtype=torch.float16, use_safetensors=True).to("cuda").eval(); s.mos = distillmos.ConvTransformerSQAModel().eval().cuda(); s.torch = torch
    def dinle(s, x, metin):
        """x: 16 kHz; döner: (yazılan, mos, hız, perde, puan)"""
        import librosa, numpy as np
        T = s.torch
        with T.no_grad():
            f = s.pr(x, sampling_rate=16000, return_tensors="pt").input_features.to("cuda", T.float16)
            t = s.pr.batch_decode(s.wh.generate(f, language="tr", task="transcribe", max_new_tokens=100), skip_special_tokens=True)[0].strip(); d = float(s.mos(T.tensor(x, dtype=T.float32)[None].cuda())[0])
        hiz = len(re.findall("[aeıioöuü]", harfler(metin))) / max(0.2, len(x) / 16000 - 0.16)
        f0 = librosa.pyin(x.astype(np.float64), fmin=110, fmax=550, sr=16000)[0]; f0 = float(np.nanmedian(f0)) if np.isfinite(f0).any() else 110.0
        return t, d, hiz, f0, d - 0.9 * max(0, hiz - 5.4) - 0.15 * max(0, abs(12 * np.log2(f0 / 240)) - 2)


def kaydet(L):
    import librosa, soundfile as sf, torch
    from voxcpm import VoxCPM
    os.makedirs(SON, exist_ok=True); ornek = os.path.join(HAM, f"ornek{os.getpid()}.wav"); x, sr = sf.read(ORNEK); sf.write(ornek, x, sr)
    o = Kulak(); m = VoxCPM.from_pretrained(os.path.join(ATOLYE, "m", "voxcpm2"), load_denoiser=False, optimize=False); kotu = []
    for k in L:
        R = []
        for i in range(3 * DENEME):   # ilk DENEME'de tutan çıkmazsa tutana dek sürer
            wav = os.path.join(HAM, f"{k}-{i:02d}.wav"); torch.manual_seed(int(os.environ.get("TOHUM", 2000)) + 37 * i + len(k))
            w = m.generate(text=okunus(SOZ[k]), cfg_value=(2.0, 1.7, 2.3)[i % 3], inference_timesteps=(10, 14)[i % 2], reference_wav_path=ornek, prompt_wav_path=ornek, prompt_text=ORNEK_METIN)
            sf.write(wav, w, m.tts_model.sample_rate); x, sr = librosa.load(wav, sr=16000); t, d, hiz, f0, p = o.dinle(kes(x, sr), SOZ[k]); R.append((tutar(t, k), p, wav, t))
            print(f"   {k}-{i:02d} {'+' if R[-1][0] else '-'} puan {p:.2f} mos {d:.2f} hız {hiz:.1f} perde {f0:.0f}  {t}", flush=True)
            iyi = [r[1] for r in R if r[0]]
            if iyi and (max(iyi) > COKIYI or sum(p > ESIK for p in iyi) >= YETER or i >= DENEME - 1): break
        R.sort(key=lambda r: (r[0], r[1]), reverse=True)
        if R[0][0]: q = mp3(R[0][2], k); degistir(os.path.join(SON, k + ".json"), json.dumps(q, ensure_ascii=False)); print("TAMAM", k, os.path.basename(R[0][2]), q["s"], flush=True)
        else: kotu.append(k); print("TUTMADI", k, flush=True)
    return kotu
def denetle():
    import librosa, numpy as np
    P = {k: q for k, q in oku().items() if q["m"] == SOZ.get(k)}; o = Kulak(); tam = 0
    for k, q in P.items():
        h = os.path.join(HAM, "_d.mp3"); open(h, "wb").write(base64.b64decode(q["b"])); x, sr = librosa.load(h, sr=None); t, d, hiz, f0, p = o.dinle(librosa.resample(x, orig_sr=sr, target_sr=16000), SOZ[k]); ok = tutar(t, k); tam += ok
        a = np.abs(x); s = np.where(a > 0.01)[0]
        print(f"{'OK  ' if ok else 'FARK'} {k:14} {len(x) / sr:.2f} sn  {olc_lufs(x, sr):6.1f} LUFS  tepe {20 * np.log10(a.max()):5.1f} dB  baş {s[0] / sr * 1000:3.0f} ms son {(len(x) - s[-1]) / sr * 1000:3.0f} ms  mos {d:.2f} hız {hiz:.1f} perde {f0:.0f}  {t}", flush=True)
    print(f"{tam}/{len(P)} harfi harfine; eksik: {[k for k in SOZ if k not in P]}")


if __name__ == "__main__":
    A = sys.argv[1:]; P = oku(); L = [k for k in SOZ if P.get(k, {}).get("m") != SOZ[k]]
    if "--liste" in A:
        for k, v in SOZ.items(): print("YENİ" if k in L else "    ", f"{k:14} {v}")
        sys.exit()
    if not os.environ.get("PIRIL_ORTAM"):   # kendi ortamı varsa onu, yoksa hazır ComfyUI Python'u + ek/ klasörünü kullanır
        aday = [os.path.join(ATOLYE, "ortam", "Scripts", "python.exe"), os.path.join(ATOLYE, "ortam", "bin", "python"),
                os.path.join(os.path.dirname(ATOLYE), "araclar", "comfy", "ComfyUI_windows_portable", "python_embeded", "python.exe")]
        py = next((p for p in aday if os.path.exists(p)), sys.executable)
        sys.exit(subprocess.run([py, "-B", os.path.abspath(__file__), *A], env={**os.environ, "PIRIL_ORTAM": "1", "PYTHONUTF8": "1", "HF_HUB_OFFLINE": "1", "TRANSFORMERS_OFFLINE": "1",
                                "HF_HUB_DISABLE_TELEMETRY": "1", "NUMBA_CACHE_DIR": os.path.join(HAM, "nb")}).returncode)
    ek = os.path.join(ATOLYE, "ek")
    if "python_embeded" in sys.executable and os.path.isdir(ek): sys.path.insert(0, ek)
    if "--denetle" in A: denetle(); sys.exit()
    for a in A:
        if a.startswith("--yalniz="): L = [k for k in a[9:].split(",") if k in SOZ]
        if a.startswith("--parca="): i, n = map(int, a[8:].split("/")); L = L[i - 1::n]
    if "--paketle" in A: L = []
    k = kaydet(L) if L else []; yaz(oku())
    print("DİKKAT, doğru okunmadı, kaydedilmedi:" if k else "tamam", *k)
