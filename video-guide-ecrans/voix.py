"""Voix off française hors ligne (Piper via sherpa-onnx) : une ligne = un instant du film.
Usage : python voix.py <dossier-modele> <sortie-dir>"""
import sys, json, glob, numpy as np, soundfile as sf, sherpa_onnx as so
model, out = sys.argv[1], sys.argv[2]
DUR = 30.0
LINES = json.load(open("narration.json"))
tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(
    vits=so.OfflineTtsVitsModelConfig(model=glob.glob(model + "/*.onnx")[0], lexicon="",
        tokens=model + "/tokens.txt", data_dir=model + "/espeak-ng-data", noise_scale=0.6, length_scale=1.0),
    num_threads=4)))
SR = 48000
mix = np.zeros(int(DUR * SR), dtype=np.float32)
end = 0
for i, l in enumerate(LINES):
    a = tts.generate(l.get("say", l["text"]), sid=0, speed=l.get("speed", 0.88))
    x = np.array(a.samples, dtype=np.float32)
    nz = np.where(np.abs(x) > 0.01)[0]
    x = x[max(0, nz[0] - 400): nz[-1] + 1500]
    n = int(len(x) * SR / a.sample_rate)
    x = np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x)
    s = int(l["at"] * SR)
    fin = l["at"] + n / SR
    print(f'{l["at"]:5.2f} -> {fin:5.2f}  {l["text"]}', "  !!! CHEVAUCHEMENT" if l["at"] < end else "")
    if fin > DUR: sys.exit("La voix dépasse la fin du film")
    mix[s:s + n] += x; end = fin; l["end"] = round(fin, 2)
mix *= 0.8 / np.abs(mix).max()
sf.write(out + "/voix.wav", np.stack([mix, mix], 1), SR)
json.dump(LINES, open(out + "/lignes.json", "w"), ensure_ascii=False)
