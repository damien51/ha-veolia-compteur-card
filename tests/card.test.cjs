// Run with node --test. Load the shipped module with just the Lovelace host stubs.
const test = require("node:test");
const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const {runInNewContext} = require("node:vm");

const elements = new Map();
const clock = class extends Date {
  static now() { return Date.parse(clock.instant); }
};
clock.instant = "2026-06-15T12:00:00Z";
runInNewContext(readFileSync(join(__dirname,"../dist/ha-veolia-compteur-card.js"),"utf8"), {
  HTMLElement: class {}, window:{}, Date:clock,
  customElements:{get:name=>elements.get(name), define:(name,cls)=>elements.set(name,cls)},
  document:{createElement:()=>({addEventListener(){}})},
});
const Card = elements.get("veolia-compteur-card");
const Editor = elements.get("veolia-compteur-card-editor");

function card(h,meter) {
  const c = Object.create(Card.prototype);
  c.root = {querySelector:()=>null};
  c.isConnected = true;
  c.setConfig({theme:"light",meter,period:"finances"});
  c.hass = h;
  return c;
}

function home() {
  return {config:{time_zone:"Europe/Paris"},entities:{},states:{}};
}

function addMeter(h,area,sub,invoice,dailySub=sub) {
  const ids = {};
  for (const [key,suffix,state] of [
    ["daily","derniere_consommation_journaliere_publiee","120"],
    ["index","index_du_compteur","10"],
    ["invoice_amount","derniere_facture_ttc",invoice],
  ]) {
    const id = `sensor.${area}_veolia_compteur_${key==="daily"?dailySub:sub}_${suffix}`;
    ids[key] = id;
    h.entities[id] = {device_id:area,translation_key:key};
    h.states[id] = {state,attributes:{}};
  }
  return ids;
}

test("a renamed daily sensor cannot move another device's invoices to the selected meter",()=>{
  const h = home();
  const a = addMeter(h,"a","100","12");
  const b = addMeter(h,"b","200","34","100");
  for (const states of [h.states,Object.fromEntries(Object.entries(h.states).reverse())]) {
    for (const [sub,expected] of [["100",a],["200",b]]) {
      const c = card({...h,states},sub);
      assert.equal(c.ids?.daily,expected.daily);
      assert.equal(c.ids?.index,expected.index);
      assert.equal(c.ids?.invoice_amount,expected.invoice_amount);
    }
  }
});

test("indistinguishable meter names fail closed",()=>{
  const h = home();
  addMeter(h,"a","100","12");
  addMeter(h,"b","100","34");
  assert.equal(card(h,"100").ids,undefined);
});

test("a partially loaded device cannot claim another registered meter",()=>{
  const h = home();
  addMeter(h,"a","100","12");
  const b = addMeter(h,"b","200","34","100");
  h.states = {[b.daily]:h.states[b.daily],[b.invoice_amount]:h.states[b.invoice_amount]};
  assert.equal(card(h,"100").ids,undefined);
  for (const entity of Object.values(h.entities)) delete entity.translation_key;
  const selected = card(h,"200");
  assert.equal(selected.ids?.daily,b.daily);
  assert.equal(selected.ids?.invoice_amount,b.invoice_amount);
});

test("card and editor track late, replaced and removed states with a preloaded registry",()=>{
  const h = home();
  addMeter(h,"a","100","12");
  const initial = {...h.states};
  const b = addMeter(h,"b","200","34");
  const d = addMeter(h,"d","300","56");
  const all = h.states;
  const withMeter = ids=>({...initial,...Object.fromEntries(Object.values(ids).map(id=>[id,all[id]]))});
  const editor = new Editor();
  editor.append = ()=>{};
  editor.setConfig({});
  const c = card({...h,states:initial});
  for (const [states,extra] of [[initial,[]],[withMeter(b),["200"]],[withMeter(d),["300"]],[initial,[]]]) {
    c.hass = editor.hass = {...h,states};
    assert.equal(c.ids?.invoice_amount,extra.length?undefined:"sensor.a_veolia_compteur_100_derniere_facture_ttc");
    const choices = editor.form.schema.find(f=>f.name==="meter").selector.select.options;
    assert.deepEqual(Array.from(choices,o=>o.value),["auto","100",...extra]);
  }
});

test("month and year never plot the previous calendar period while readings lag",()=>{
  const c = Object.create(Card.prototype);
  Object.assign(c,{lang:"fr",chosen:"L",latest:"2026-12-30",today:"2027-01-02",
    rows:new Map([["2026-12-30",{L:120}]])});
  for (const tab of [2,3]) {
    c.tab = tab;
    assert.ok(c.series().every(p=>p.value==null));
  }
  c.tab = 0;
  assert.equal(c.series().at(-1).value,120);
  c.tab = 1;
  assert.ok(c.series().some(p=>p.value===120));
  c.latest = "2027-01-31";
  c.today = "2027-02-02";
  c.rows.set(c.latest,{L:240});
  c.tab = 2;
  assert.equal(c.series().length,28);
  assert.ok(c.series().every(p=>p.value==null));
  c.tab = 3;
  assert.equal(c.series()[0].value,240);
  c.tab = 2;
  c.latest = "2027-02-01";
  c.rows.set(c.latest,{L:360});
  assert.equal(c.series()[0].value,360);
});

test("local midnight updates the calendar even if entity states are unchanged",()=>{
  const h = home();
  addMeter(h,"a","100","12");
  clock.instant = "2026-12-31T22:59:00Z";
  const c = card(h,"100");
  assert.match(c.root.innerHTML,/Factures TTC · 2026/);
  clock.instant = "2026-12-31T23:01:00Z";
  c.hass = h;
  assert.match(c.root.innerHTML,/Factures TTC · 2027/);
});
