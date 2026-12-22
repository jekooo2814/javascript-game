"""Empaqueta el juego y las licencias en un HTML autónomo."""
from pathlib import Path
from urllib.parse import unquote
import base64
import re

base = Path(__file__).resolve().parent
html = (base/'index.html').read_text(encoding="utf-8")
css = (base/'style.css').read_text(encoding="utf-8")
html = re.sub(r'<link rel="stylesheet" href="style.css"\s*/?>',lambda m: '<style>'+css+'</style>',html)
def embed(match):
    return '<script>'+ (base/match[1]).read_text(encoding="utf-8") + '</script>'
# Preserva la URL pública de cualquier README al mejorar el juego o cambiar su nombre.
readme = unquote((base/'README.md').read_text(encoding='utf-8'))
page = re.search(r'https://[\w.-]+\.github\.io/([\w.-]+)/', readme).group(0)
html = re.sub(r'<script src="([^"]+)"></script>',embed,html)
for filename, kind in [('cinzel.ttf','font/ttf'),('cover.png','image/png'),('valley.png','image/png'),('luma.svg','image/svg+xml')]:
    path = 'assets/'+filename
    data = base64.b64encode((base/path).read_bytes()).decode('ascii')
    html = html.replace(path, 'data:'+kind+';base64,'+data)
license_text = (base/'assets'/'OFL.txt').read_text(encoding="utf-8")
html = html.replace('</body>', '<script type="text/plain">'+license_text+'</script></body>')
assert 'src="' not in html and 'href="style.css"' not in html
Path('Luma.html').write_text(html, encoding="utf-8")
