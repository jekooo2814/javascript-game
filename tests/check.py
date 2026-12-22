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
        p = browser.new_page(viewport=dict(zip(["width","height"],size)),has_touch=mobile)
        p.set_default_timeout(8000)
        p.on("pageerror", lambda e: errors.append(str(e)))
        p.goto(url)
        return p

    for mobile, english in [(False, False), (True, False), (False, True), (True, True)]:
        p = page(mobile)
        if english:
            p.click("#language")
            assert p.inner_text("#start") == "Start adventure"
            p.reload()
            assert p.evaluate("document.documentElement.lang") == "en"
        result = p.evaluate((root/"tests/campaign.js").read_text().strip().rstrip(";"))
        print(result)
        assert result[1] == list(range(9))
        assert result[2] == ("The first morning" if english else "La primera mañana")
        p.close()
    p = page()
    p.click("text=Capítulos")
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
    p.get_by_role("button", name="false",exact=True).click()
    assert p.inner_text("#feedback")
    p.get_by_role("button", name="true",exact=True).click()
    p.fill("#answer","let luz = true;")
    p.press("#answer","Enter")
    p.click("text=Continuar")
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
    p = page(True)
    p.tap("#start")
    p.tap("text=Entrar al mundo")
    p.tap("#jump")
    p.wait_for_function("p.y < 395")
    p.tap("#pause")
    p.locator("dialog button",has_text="Ajustes").tap()
    p.locator("dialog button",has_text="Exploración").tap()
    assert p.evaluate("book.assist")
    p.locator("dialog button",has_text="English").tap()
    assert p.inner_text("h2") == "Settings"
    p.tap("text=Back")
    assert p.inner_text("h2") == "Pause"
    p.tap("text=Resume")
    assert p.evaluate("book.lang === 'en' && !box.open")
    assert not errors, errors
    print("Menús, controles, guardado, habilidades y reintentos correctos.")
    browser.close()
server.shutdown()
