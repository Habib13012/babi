"""Assemble pubs.html à partir des éléments 3D de ../index.html et des scènes de scenes.js."""
s = open("../index.html").read()
a, b = s.index("const lines=await"), s.index("function render(t){")
tete, corps = s[:a], s[a:b]
i, j = corps.index("const lines=await"), corps.index("const W=st.W")
corps = """const PUB=new URLSearchParams(location.search).get('pub')||'1',P=(await(await fetch('./pubs/pubs.json')).json())[PUB],DUR=P.duree;
const st=new ExplainerStage({id:'pub-'+PUB,title:P.nom,duration:DUR,fps:30,aspect:'9:16',lang:'fr',bg:INK});
const OFF=2.5;
""" + corps[j:]
fin = s[s.index("function lerpC"):]
open("../pubs.html", "w").write(tete + corps + open("scenes.js").read() + "\n" + fin)
