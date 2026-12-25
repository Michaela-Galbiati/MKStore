"""Browser acceptance checks for the customer journey; all orders remain local."""
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect
base=os.getenv("BASE_URL","http://localhost:8000").rstrip("/")
with sync_playwright() as p:
 browser=p.chromium.launch()
 page=browser.new_page(viewport={"width":1365,"height":900},reduced_motion="reduce")
 errors=[];external=[];failures=[]
 page.on("pageerror",lambda e:errors.append(str(e)))
 page.on("request",lambda r:external.append(r.url) if urlsplit(r.url).netloc not in ("",urlsplit(base).netloc) else None)
 page.on("response",lambda r:failures.append((r.status,r.url)) if r.status>=400 else None)
 def path(route,heading):
  page.goto(base+"/#"+route)
  expect(page.locator("main h1")).to_contain_text(heading)
  assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),route
 path("/","Madeira que")
 expect(page.locator(".mood-card")).to_have_count(4)
 expect(page.locator(".hero-photo img")).to_be_visible()
 page.wait_for_function("document.querySelector('.hero-photo img').naturalWidth>0")
 page.get_by_role("link",name="Explorar showroom").click()
 expect(page.locator(".room-visual")).to_be_visible()
 page.get_by_role("button",name="Caramelo Contemporâneo").click()
 expect(page.locator(".showroom-caption")).to_contain_text("Caramelo Contemporâneo")
 page.get_by_role("button",name="Quarto").click()
 expect(page.locator(".room-quarto")).to_be_visible()
 page.get_by_label("Modelo do painel").select_option("colecao")
 page.get_by_label("Tom da parede").select_option("#79523a")
 expect(page.locator(".showroom-caption")).to_contain_text("60 × 80 cm")
 page.get_by_role("button",name="Usar combinação no configurador").click()
 expect(page.locator("main h1")).to_contain_text("Coleção")
 expect(page.get_by_role("button",name="Madeira marrom",exact=True)).to_have_attribute("aria-pressed","true")
 expect(page.get_by_role("button",name="Sombra mineral",exact=True)).to_have_attribute("aria-pressed","true")
 expect(page.get_by_role("button",name="Caramelo",exact=True)).to_have_attribute("aria-pressed","true")
 page.get_by_label("Quantidade").fill("2")
 page.get_by_role("button",name="Adicionar ao carrinho").click()
 expect(page.locator("main h1")).to_contain_text("Suas composições")
 expect(page.locator("main aside")).to_contain_text("398,00")
 page.get_by_role("link",name="Revisar solicitação").click()
 page.get_by_label("Entendi que esta solicitação é fictícia.").check()
 page.get_by_role("button",name="Criar pedido de demonstração").click()
 expect(page.locator("main h1")).to_contain_text("Pedido #1")
 page.get_by_label("Simular alteração de status").select_option("Em produção")
 expect(page.locator(".timeline")).to_contain_text("Em produção")
 page.reload()
 expect(page.locator("main h1")).to_contain_text("Pedido #1")
 expect(page.locator(".timeline")).to_contain_text("Em produção")
 path("/materiais","Observe a matéria")
 expect(page.locator(".material-tile")).to_have_count(33)
 page.get_by_role("button",name="Bordas",exact=True).click()
 expect(page.locator(".material-tile")).to_have_count(12)
 page.locator(".material-tile").filter(has_text="Nogueira").click()
 expect(page.locator("dialog")).to_be_visible()
 page.wait_for_function("document.querySelector('dialog img').naturalWidth>0")
 page.keyboard.press("Escape")
 expect(page.locator("dialog")).not_to_be_visible()
 expect(page.locator(".material-tile").filter(has_text="Nogueira")).to_be_focused()
 path("/sobre","O design começa")
 expect(page.locator(".credit-card")).to_have_count(4)
 for width in (1365,768,375,320):
  page.set_viewport_size({"width":width,"height":860})
  for route,heading in [("/","Madeira que"),("/showroom","Visualize"),("/materiais","Observe"),("/catalogo","O formato"),("/catalogo/essencial","Essencial"),("/configurador/classico","Clássico"),("/carrinho","Suas composições"),("/checkout-demo","Simule"),("/pedidos","Pedidos"),("/pedidos/1","Pedido #1"),("/sobre","O design começa")]:
   path(route,heading)
 assert not errors,errors
 assert not external,external
 assert not failures,failures
 browser.close()
print("Showroom, 33 acabamentos, modal, configuração, carrinho, pedido, 44 verificações responsivas: OK")
