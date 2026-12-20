from pathlib import Path
import base64,zipfile
root=Path(__file__).resolve().parent
out=root.parent/'outputs'
out.mkdir(exist_ok=True)
def read(f):return (root/f).read_text('utf-8')
def enc(f):return base64.b64encode((root/f).read_bytes()).decode()
html=read('index.tpl')
for k,f in [('SIM','sim.js'),('WORLD','world.js'),('APP','app.js'),('THREE','three.js'),('FONT','black.ttf'),('ART','cover.png')]:
    html=html.replace('~'+k+'~',enc(f) if k in ('FONT','ART') else read(f))
html+='\n<!--\n'+read('three-license.txt')+'\n'+read('black-license.txt')+'\n-->'
game=out/'BULKER_SUCKER.html'
game.write_text(html,encoding='utf-8')
print(game,game.stat().st_size)
if (root/'server.js').exists():
    with zipfile.ZipFile(out/'BULKER_SUCKER_LAN.zip','w',zipfile.ZIP_DEFLATED,compresslevel=5) as z:
        z.write(game,game.name)
        for f in ['server.js','sim.js','Start-LAN.cmd','README.txt']:
            z.write(root/f,f)
        for f in ['index.tpl','world.js','app.js','black.ttf','cover.png','three.js','black-license.txt','three-license.txt','pack.py','art-prompt.txt','sim.js','rules.cjs']:
            z.write(root/f,'source/'+f)
