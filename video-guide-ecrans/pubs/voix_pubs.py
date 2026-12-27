"""Voix off des pubs (hors ligne). Usage : python voix_pubs.py <kokoro|gilles> <dossier-modeles> <sortie>"""
import sys, json, glob, numpy as np, soundfile as sf, sherpa_onnx as so
kind, root, out = sys.argv[1:4]
if kind == "kokoro":
    d = root + "/kokoro-multi-lang-v1_0"
    mc = so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=d+"/model.onnx", voices=d+"/voices.bin", tokens=d+"/tokens.txt",
        data_dir=d+"/espeak-ng-data", dict_dir=d+"/dict", lexicon=d+"/lexicon-us-en.txt,"+d+"/lexicon-zh.txt", lang="fr"), num_threads=4)
    sid, speed = 30, .95
else:
    d = glob.glob(root + f"/vits-piper-fr_FR-{kind}-*/")[0]
    mc = so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(model=glob.glob(d+"/*.onnx")[0], lexicon="", tokens=d+"/tokens.txt", data_dir=d+"/espeak-ng-data"), num_threads=4)
    sid, speed = 0, .92
tts = so.OfflineTts(so.OfflineTtsConfig(model=mc)); SR = 48000
for n, pub in json.load(open("pubs.json")).items():
    mix = np.zeros(int(pub["duree"]*SR), dtype=np.float32); end = 0
    for l in pub["voix"]:
        a = tts.generate(l["say"], sid=sid, speed=speed); x = np.array(a.samples, dtype=np.float32)
        nz = np.where(np.abs(x) > .01)[0]; x = x[max(0, nz[0]-400):nz[-1]+1500]
        m = int(len(x)*SR/a.sample_rate); x = np.interp(np.linspace(0, len(x)-1, m), np.arange(len(x)), x)
        fin = l["at"] + m/SR; print(f'pub{n} {l["at"]:5.2f} -> {fin:5.2f} {l["say"]}', "!!! CHEVAUCHEMENT" if l["at"] < end else "", "!!! TROP LONG" if fin > pub["duree"] else "")
        s = int(l["at"]*SR); x = x[:len(mix)-s]; mix[s:s+len(x)] += x; end = fin
    mix *= .8/np.abs(mix).max(); sf.write(f"{out}/pub{n}-{kind}.wav", np.stack([mix, mix], 1), SR)
