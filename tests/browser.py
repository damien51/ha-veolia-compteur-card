"""Render the published card in Chromium with a synthetic Lovelace host."""
import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

script = Path(__file__).resolve().parents[1] / "dist/ha-veolia-compteur-card.js"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
    for mobile in (False, True):
        page = browser.new_page(viewport={"width": 390 if mobile else 1100, "height": 920},
                                has_touch=mobile, is_mobile=mobile)
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.set_content('<meta name="viewport" content="width=device-width, initial-scale=1">')
        page.clock.set_fixed_time("2026-06-15T12:00:00Z")
        page.add_script_tag(path=str(script))
        page.evaluate("""mobile => {
          window.requests = [];
          const card = document.createElement('veolia-compteur-card');
          const hass = {config:{time_zone:'Europe/Paris'}, states:{}, entities:{}, language:'fr',
            async callWS({statistic_ids}) {
              requests.push(statistic_ids);
              return Object.fromEntries(statistic_ids.map(id => [id, Array.from({length:14}, (_,i) =>
                ({start:Date.UTC(2026,5,i+1,12), state:id.includes(':cout_') ? 0.6 : 107+i}))]));
            }};
          for (const [key,suffix,state] of [
            ['daily','derniere_consommation_journaliere_publiee','120'],
            ['index','index_du_compteur','10'],
            ['invoice_amount','derniere_facture_ttc','89.12'],
            ['invoiced_year','montant_facture_cette_annee','unknown']]) {
            const id = 'sensor.veolia_compteur_90001_'+suffix;
            hass.entities[id] = {device_id:'meter',translation_key:key};
            hass.states[id] = {state,attributes:key==='invoiced_year'?{ignored_invoices:2}:{date_releve:'2026-06-14'}};
          }
          card.setConfig({theme:mobile?'dark':'light',privacy:mobile});
          document.body.append(card);
          card.hass=hass;
        }""", mobile)
        card = page.locator("veolia-compteur-card")
        expect(card.locator(".col")).to_have_count(7)
        expect(card.locator(".value")).to_contain_text("120")
        if mobile:
            assert page.evaluate("requests") == [["veolia_compteur:eau_90001"]]
            expect(card.locator('[data-period="4"]')).to_have_count(0)
            assert "€" not in card.inner_text()
            for button in card.locator("button:not(.col):visible, summary:visible").all():
                assert button.bounding_box()["height"] >= 39.5, button.inner_text()
            card.locator('[data-period="1"]').tap()
            card.locator(".col").first.tap()
        else:
            card.locator('[data-period="1"]').click()
            card.locator(".col").first.focus()
            page.keyboard.press("ArrowRight")
            expect(card.locator(".col").nth(1)).to_be_focused()
        tip = card.locator(".tip")
        expect(tip).to_contain_text("Semaine précédente")
        rect = tip.bounding_box()
        assert rect["y"] + rect["height"] <= card.locator(".plot").bounding_box()["y"]
        if not mobile:
            page.keyboard.press("Escape")
            expect(tip).to_be_hidden()
            card.locator('[data-step="-1"]').focus()
            page.keyboard.press("Enter")
            expect(card.locator(".when")).to_contain_text("1 juin – 7 juin")
            expect(card.locator(".value")).to_contain_text("0,770")
            # June 1 is the first reading: the focus moves to the arrow that still works.
            expect(card.locator('[data-step="-1"]')).to_be_disabled()
            expect(card.locator('[data-step="1"]')).to_be_focused()
            page.keyboard.press("Enter")
            expect(card.locator(".when")).to_contain_text("8 juin – 14 juin")
            expect(card.locator('[data-step="1"]')).to_be_disabled()
            card.locator('[data-period="4"]').click()
            expect(card.locator(".invoice")).to_contain_text("89,12")
            expect(card.locator(".ignored")).to_contain_text("2 factures")
            assert card.locator(".annual").bounding_box()["width"] > 850
            page.set_viewport_size({"width": 390, "height": 920})
            expect(card.locator(".fold")).to_have_count(2)
            expect(card.locator(".ignored")).to_be_visible()
            card.locator(".fold-billing > summary").click()
            expect(card.locator(".billing")).to_contain_text("Prix moyen TTC")
            page.evaluate("document.querySelector('veolia-compteur-card').setConfig({compact:true,period:'day',theme:'home-assistant'})")
            expect(card.locator(".col")).to_have_count(7)
            assert card.bounding_box()["height"] < 320
            page.set_viewport_size({"width": 1100, "height": 920})
            page.evaluate("document.querySelector('veolia-compteur-card').setConfig({theme:'light',period:'finances'})")
            expect(card.locator(".fold")).to_have_count(0)
        assert card.evaluate("c => [...c.root.querySelectorAll('.tabs,.chart,.annual,.invoice')].every(el => el.scrollWidth <= el.clientWidth + 1)")
        assert not errors, errors
        print("OK", "mobile" if mobile else "desktop")
        page.close()
    browser.close()
