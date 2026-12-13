const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const read=p=>readFileSync(p,'utf8');
test('institutional VITRINI Link offers checkout, live models and secondary WhatsApp',()=>{
 const html=read('vitrini-link.html').split('</main>')[0];
 assert.equal((html.match(/href="https:\/\/link\.daysicunha\.com\.br\/comprar\/"[^>]*>Quero o meu · R\$ 99,90/g)||[]).length,2);
 assert.ok(html.includes('href="https://link.daysicunha.com.br/#modelos"'));
 assert.match(html,/href="https:\/\/wa\.me\/[^"]+"[^>]*>Tirar dúvidas no WhatsApp/);
});
test('showroom and packaged services send buyers to dedicated destinations',()=>{
 const js=read('assets/js/products-experience.js'), h=read('servicos.html');
 assert.ok(js.includes("href:'https://local.daysicunha.com.br/'"));
 assert.ok(js.indexOf('link.href=data.href') < js.indexOf('    syncAnchor();'));
 assert.ok(js.includes("href:'https://link.daysicunha.com.br/'"));
 assert.ok(h.includes('href="studio-criativo.html#pacotes-identidade"'));
 assert.ok(h.includes('href="studio-criativo.html#pacotes-artes"'));
 assert.ok(h.includes('href="presenca.html">Conhecer DAYSLUME Presença'));
});
