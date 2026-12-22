"""Prueba la compilación local con python tests/check.py."""
import os
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
os.chdir(root)
server = ThreadingHTTPServer(("127.0.0.1", 0), SimpleHTTPRequestHandler)
Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    errors = []

    def page(mobile=False):
        size = (390, 844) if mobile else (1200, 675)
        p = browser.new_page(viewport=dict(zip(["width", "height"], size)), has_touch=mobile)
        p.set_default_timeout(8000)
        p.on("pageerror", lambda e: errors.append(str(e)))
        p.goto(url)
        return p

    campaign = (root / "tests/campaign.js").read_text().strip().rstrip(";")
    for case, (mobile, english) in enumerate([(False, False), (True, False), (False, True), (True, True)]):
        p = page(mobile)
        p.evaluate(f"book.seed = {[104729, 271828, 314159, 161803][case]}")
        if english:
            p.click("#language")
            assert p.inner_text("#start") == "Start adventure"
            p.reload()
            assert p.evaluate("document.documentElement.lang") == "en"
        result = p.evaluate(campaign)
        print(result)
        assert result[1] == list(range(9))
        assert result[2] == ("The first morning" if english else "La primera mañana")
        assert p.evaluate("book.decisions.length === 2") if result[0].count("choice") == 2 else True
        p.close()

    extra_seeds = [int(value) for value in os.getenv("SEEDS", "").split(",") if value.strip()]
    for seed in extra_seeds:
        p = page()
        p.evaluate(f"book.seed = {seed}")
        result = p.evaluate(campaign)
        print(f"Semilla {seed}: campaña completa, {result[0].count('retry')} reintentos")
        assert result[1] == list(range(9)) and result[2] == "La primera mañana"
        p.close()

    p = page()
    p.locator('#title button[data-menu]', has_text="Capítulos").click()
    assert p.locator("button.chapter:disabled").count() == 2
    p.click("text=Volver")
    p.click("text=Diario de Luma")
    assert p.locator("summary").count() == 9
    p.keyboard.press("Escape")
    p.click("#start")
    p.click("text=Entrar al mundo")
    p.keyboard.down("d")
    p.wait_for_function("p.x > 128")
    p.keyboard.up("d")
    p.keyboard.press("Space")
    p.wait_for_function("p.y < 395")
    p.keyboard.press("Escape")
    assert p.evaluate("box.open && mode==='pause'")
    p.click("text=Seguir")
    p.evaluate("terminal(gates[0])")
    p.get_by_role("radio", name="false", exact=True).click()
    p.get_by_role("button", name="Comprobar", exact=True).click()
    assert p.inner_text("#feedback")
    assert p.locator("#box input:not([type=radio])").count() == 0
    p.get_by_role("radio", name="true", exact=True).click()
    p.get_by_role("button", name="Comprobar", exact=True).click()
    p.click("text=Continuar")
    assert p.evaluate("mode === 'memory' && gates[0].on")
    p.click("text=Seguir viaje")
    p.reload()
    p.click("#start")
    p.click("text=Entrar al mundo")
    assert p.evaluate("gates[0].on && p.x === gates[0].x && platforms.filter(b=>b.light).length===4")
    p.evaluate("()=>{for(let i=0;i<3;i++){inv=0;hurt()}}")
    p.click("text=Reintentar")
    assert p.evaluate("health===3 && !box.open")
    p.evaluate("()=>{learn(1);learn(2);press('w');step(.01);press('w');step(.01);press('shift')}")
    assert p.evaluate("!airJump && cooldown>0")
    p.close()

    p = page()
    mechanics = p.evaluate((root / "tests/mechanics.js").read_text().strip().rstrip(";"))
    print(mechanics)
    assert len(mechanics) == 18
    p.close()

    p = page(True)
    p.tap("#start")
    p.tap("text=Entrar al mundo")
    p.tap("#jump")
    p.wait_for_function("p.y < 395")
    p.tap("#pause")
    p.locator("dialog button", has_text="Ajustes").tap()
    p.locator("dialog button", has_text="Exploración").tap()
    assert p.evaluate("book.assist")
    p.locator("dialog button", has_text="English").tap()
    assert p.inner_text("h2") == "Settings"
    p.tap("text=Back")
    assert p.inner_text("h2") == "Pause"
    p.tap("text=Resume")
    assert p.evaluate("book.lang === 'en' && !box.open")
    p.evaluate("[2, 4].forEach(learn)")
    for width, height in [(390, 844), (320, 568), (844, 390)]:
        p.set_viewport_size({"width": width, "height": height})
        p.wait_for_timeout(80)
        assert p.evaluate("""() => {
          const visible = [...document.querySelectorAll('footer button:not([hidden])')];
          return visible.length === 6 && visible.every(button => {
            const r = button.getBoundingClientRect();
            return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && r.width >= 44;
          }) && document.documentElement.scrollWidth <= innerWidth;
        }""")
    assert not errors, errors
    print("Menús, controles, guardado, habilidades y reintentos correctos.")
    browser.close()
    server.shutdown()
