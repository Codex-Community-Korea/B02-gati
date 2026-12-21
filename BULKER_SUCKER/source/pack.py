from pathlib import Path
import base64,zipfile
root=Path(__file__).resolve().parent
packaged=root.name=='source' and (root.parent/'server.js').exists()
out=root.parent if packaged else root.parent/'outputs'
out.mkdir(exist_ok=True)
def read(f):return (root/f).read_text('utf-8')
def enc(f):return base64.b64encode((root/f).read_bytes()).decode()
html=read('index.tpl')
for k,f in [('SIM','sim.js'),('WORLD','world.js'),('APP','app.js'),('TRAILER','trailer.js'),('THREE','three.js'),('FONT','black.ttf'),('ART','cover.png')]:
    html=html.replace('~'+k+'~',enc(f) if k in ('FONT','ART') else read(f))
html+='\n<!--\n'+read('three-license.txt')+'\n'+read('black-license.txt')+'\n-->'
game=out/'BULKER_SUCKER.html'
game.write_bytes(html.encode('utf-8'))
print(game,game.stat().st_size)
if packaged:
    (out/'sim.js').write_bytes((root/'sim.js').read_bytes())
if (root/'server.js').exists():
    with zipfile.ZipFile(out/'BULKER_SUCKER_LAN.zip','w',zipfile.ZIP_DEFLATED,compresslevel=5) as z:
        z.write(game,game.name)
        for f in ['server.js','sim.js','Start-LAN.cmd','README.txt']:
            z.write(root/f,f)
        for f in (root/'vendor'/'ws').rglob('*'):
            if f.is_file():z.write(f,f.relative_to(root).as_posix())
        for f in ['index.tpl','world.js','app.js','trailer.js','black.ttf','cover.png','three.js','black-license.txt','three-license.txt','pack.py','art-prompt.txt','sim.js','rules.cjs']:
            z.write(root/f,'source/'+f)
