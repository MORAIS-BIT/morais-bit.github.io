/* Identificador de rochas e minerais por testes simples de campo. Funciona sem internet. Usa abre, ficha, novo, e, $ de campo.js */
const PQ=[
 ['c','Qual é a cor principal?',2,{dou:'Dourada',ama:'Amarela',mar:'Marrom',ver:'Vermelha',ros:'Rosa',rox:'Roxa',azu:'Azul',vde:'Verde',bra:'Branca',tra:'Transparente',cin:'Cinza ou prateada',pre:'Preta'}],
 ['b','Como é o brilho?',2,{M:'De metal',V:'De vidro ou pérola',F:'Sem brilho, fosca'},'Olhe numa parte recém-quebrada.'],
 ['d','O que risca o quê?',3,{u:'A unha risca a rocha',f:'Só o canivete risca a rocha',v:'O canivete não risca; a rocha risca vidro'},'Teste numa parte limpa e sem alteração.'],
 ['t','Qual é a cor do pó?',3,{bra:'Branco ou sem cor',pre:'Preto',cin:'Cinza',ver:'Vermelho ou marrom-avermelhado',ama:'Amarelo ou marrom',dou:'Dourado',vde:'Verde'},'Esfregue no lado sem esmalte de um azulejo.'],
 ['i','O ímã puxa?',3,{s:'Puxa forte',f:'Puxa fraco',n:'Não puxa'}],
 ['a','Pingando ácido muriático diluído, ferve?',3,{s:'Ferve, faz bolhas',n:'Não ferve'},'Use luva e óculos, só uma gota, em lugar aberto. Se não tiver, pule.'],
 ['p','O peso na mão, pelo tamanho?',2,{l:'Leve',n:'Normal',p:'Pesada',m:'Muito pesada, como chumbo'}],
 ['q','Batendo devagar com o martelo?',4,{a:'Amassa, não quebra',q:'Quebra ou esfarela'},'Use óculos. Teste só num pedacinho.'],
 ['x','Como ela é por dentro?',2,{cri:'Cristal com faces lisas',pla:'Folhinhas que soltam',mis:'Grãos de cores misturadas',fai:'Camadas ou faixas',are:'Grãos de areia',sei:'Seixos grudados',fin:'Massa fina e lisa',bol:'Bolinhas ou furos',gra:'Grão ou pepita'}]
];
/* nome, tipo, respostas que combinam, dica */
const PD=[
 ['Ouro','Mineral','c dou|b M|d f|t dou|i n|a n|p m|q a|x gra fin','Amassa e não quebra, e o pó continua dourado. Confirme em laboratório ou com comprador de confiança.'],
 ['Pirita (ouro de tolo)','Mineral','c dou|b M|d v|t pre|i n|a n|p p|q q|x cri gra fin','Dourada, mas quebra e o pó é preto. Pode acompanhar ouro: vale mandar analisar.'],
 ['Calcopirita (cobre)','Mineral','c dou|b M|d f|t pre|i n|a n|p p|q q|x fin gra','Minério de cobre. Dourada mais escura, às vezes com manchas azuis e roxas.'],
 ['Mica dourada (biotita alterada)','Mineral','c dou mar pre|b V|d u f|t bra|i n|a n|p l n|q q|x pla','Engana muito na bateia. Solta folhinhas e é leve.'],
 ['Muscovita (mica branca)','Mineral','c tra bra cin|b V|d u|t bra|i n|a n|p n|q q|x pla','Folhas transparentes que dobram e voltam.'],
 ['Cassiterita (estanho)','Mineral','c mar pre|b V|d v|t bra ama|i n|a n|p m|q q|x cri gra','Muito pesada e dura, com pó claro. Confirme com análise de estanho.'],
 ['Hematita (ferro)','Mineral','c cin pre ver|b M F|d f v|t ver|i n f|a n|p p|q q|x fin fai pla','O pó vermelho é o sinal mais forte.'],
 ['Magnetita (ferro)','Mineral','c pre|b M|d v|t pre|i s|a n|p p|q q|x cri gra fin','O ímã puxa com força.'],
 ['Ilmenita (titânio)','Mineral','c pre|b M|d f v|t pre|i f|a n|p p|q q|x gra fin','Comum no concentrado preto da bateia.'],
 ['Limonita ou goethita (ferro)','Mineral','c ama mar|b F|d f|t ama|i n|a n|p n p|q q|x fin bol','Ferrugem natural. Pode cobrir sulfetos.'],
 ['Minério de manganês','Mineral','c pre cin|b M F|d u f v|t pre|i n|a n|p p|q q|x fin bol','Alguns tipos sujam a mão de preto.'],
 ['Columbita-tantalita','Mineral','c pre|b M|d v|t pre ver|i f|a n|p m|q q|x cri gra','Preta e muito pesada. Aparece em pegmatito. Precisa de análise.'],
 ['Volframita (tungstênio)','Mineral','c pre mar|b M|d f|t pre ama|i f|a n|p m|q q|x cri','Muito pesada, em veio de quartzo. Precisa de análise.'],
 ['Galena (chumbo)','Mineral','c cin|b M|d u f|t cin|i n|a n|p m|q q|x cri','Quebra em cubinhos. Contém chumbo: lave as mãos e não aqueça.'],
 ['Arsenopirita','Mineral','c cin|b M|d v|t pre|i n|a n|p p|q q|x cri gra','Pode acompanhar ouro. Contém arsênio: não queime nem aqueça.'],
 ['Esfalerita (zinco)','Mineral','c mar pre ama|b V|d f|t ama bra|i n|a n|p p|q q|x cri gra','Brilho de resina.'],
 ['Molibdenita','Mineral','c cin|b M|d u|t cin|i n|a n|p p|q q|x pla','Mole, suja o dedo e solta folhas.'],
 ['Grafita','Mineral','c cin pre|b M|d u|t pre|i n|a n|p l|q q|x pla fin','Risca papel como lápis.'],
 ['Malaquita (cobre)','Mineral','c vde|b V F|d f|t vde|i n|a s|p n p|q q|x fin fai','Verde forte. Sinal de cobre por perto.'],
 ['Bauxita (alumínio)','Mineral','c ver ama bra mar|b F|d u f|t bra ver ama|i n|a n|p l n|q q|x bol fin','Bolinhas em massa de terra. Parece laterita: só a análise separa.'],
 ['Quartzo','Mineral','c tra bra ros rox cin ama|b V|d v|t bra|i n|a n|p n|q q|x cri fin','Risca vidro e quebra em curva. Roxo é ametista; amarelo pode ser citrino.'],
 ['Feldspato','Mineral','c bra ros cin|b V|d v|t bra|i n|a n|p n|q q|x cri','Quebra em degraus retos.'],
 ['Calcita','Mineral','c tra bra ama|b V|d f|t bra|i n|a s|p n|q q|x cri fin','Ferve no ácido. Não risca vidro.'],
 ['Fluorita','Mineral','c rox vde tra azu|b V|d f|t bra|i n|a n|p n|q q|x cri','Parece ametista, mas o canivete risca.'],
 ['Barita','Mineral','c bra tra ama|b V|d f|t bra|i n|a n|p p|q q|x cri pla','Clara e pesada demais para a aparência.'],
 ['Gipsita','Mineral','c bra tra|b V F|d u|t bra|i n|a n|p l|q q|x cri fin pla','A unha risca fácil.'],
 ['Talco ou pedra-sabão','Mineral','c bra vde cin|b V F|d u|t bra|i n|a n|p n|q q|x fin pla','Lisa como sabão.'],
 ['Caulim','Mineral','c bra|b F|d u|t bra|i n|a n|p l|q q|x fin','Terra branca que esfarela.'],
 ['Turmalina','Mineral','c pre vde ros azu|b V|d v|t bra|i n|a n|p n|q q|x cri','Cristal comprido, com riscos no comprimento.'],
 ['Granada','Mineral','c ver mar|b V|d v|t bra|i n f|a n|p p|q q|x cri gra','Cristais arredondados, comuns em xisto.'],
 ['Topázio','Mineral','c tra ama azu|b V|d v|t bra|i n|a n|p p|q q|x cri','Risca o quartzo. Precisa de gemólogo.'],
 ['Berilo (água-marinha, esmeralda)','Mineral','c vde azu ama tra|b V|d v|t bra|i n|a n|p n|q q|x cri','Cristal de seis lados. Precisa de gemólogo.'],
 ['Espodumênio (lítio)','Mineral','c bra vde ros cin tra|b V|d v|t bra|i n|a n|p n|q q|x cri','Cristais achatados e compridos em pegmatito. Só a análise confirma lítio.'],
 ['Lepidolita (lítio)','Mineral','c ros rox|b V|d u f|t bra|i n|a n|p n|q q|x pla','Mica rosa ou roxa.'],
 ['Zircão','Mineral','c mar ver tra|b V|d v|t bra|i n|a n|p p|q q|x cri gra','Grãos pequenos e brilhantes na bateia.'],
 ['Monazita (terras raras)','Mineral','c ama mar|b V|d f|t bra|i n f|a n|p p|q q|x gra','Pode ser radioativa: não guarde em casa.'],
 ['Diamante','Mineral','c tra ama|b V|d v|t bra|i n|a n|p n|q q|x cri gra','Muito raro. Quase sempre é quartzo ou topázio. Só gemólogo confirma. Não bata com martelo.'],
 ['Granito','Rocha','c ros cin bra|b V|d v|t bra|i n|a n|p n|q q|x mis','Quartzo, feldspato e mica misturados, visíveis a olho.'],
 ['Gnaisse','Rocha','c cin ros bra|b V|d v|t bra|i n|a n|p n|q q|x fai mis','Parecido com granito, mas em faixas.'],
 ['Basalto ou diabásio','Rocha','c pre cin|b F|d v|t cin bra|i n f|a n|p n p|q q|x fin bol','Escura e fina. Alterada, forma terra roxa.'],
 ['Gabro','Rocha','c pre cin vde|b V F|d v|t cin bra|i n f|a n|p n p|q q|x mis','Escura, de grãos grandes.'],
 ['Xisto','Rocha','c cin vde pre mar|b V|d f u|t bra cin|i n|a n|p n|q q|x pla fai','Brilha e abre em lâminas. Veja se há veios de quartzo.'],
 ['Quartzito','Rocha','c bra cin ros ama|b V|d v|t bra|i n|a n|p n|q q|x fin are fai','Muito dura. Os grãos não soltam.'],
 ['Arenito','Rocha','c ama ver bra mar ros|b F|d f v|t bra ama ver|i n|a n|p n l|q q|x are fai','Solta areia quando esfregada.'],
 ['Calcário','Rocha','c cin bra ama|b F|d f|t bra cin|i n|a s|p n|q q|x fin fai','Ferve no ácido. O dolomito ferve pouco.'],
 ['Mármore','Rocha','c bra cin ros|b V|d f|t bra|i n|a s|p n|q q|x cri mis fai','Calcário recristalizado, com grãos brilhantes.'],
 ['Argilito ou folhelho','Rocha','c cin ver mar pre|b F|d u f|t bra cin ver|i n|a n|p n l|q q|x fin fai','Barro endurecido. Molhado, tem cheiro de terra.'],
 ['Conglomerado','Rocha','c mar ver cin ama|b F|d f v|t bra ama ver|i n|a n|p n|q q|x sei','Seixos grudados. Pode guardar ouro ou diamante de rio antigo.'],
 ['Laterita (canga)','Rocha','c ver mar ama|b F|d f|t ver ama|i n f|a n|p n p|q q|x bol fin','Crosta de ferro na superfície.'],
 ['Itabirito (formação ferrífera)','Rocha','c cin pre ver|b M F|d v f|t ver pre|i n f s|a n|p p|q q|x fai','Faixas de ferro e quartzo.']
].map(([n,g,r,h])=>({n,g,h,r:Object.fromEntries(r.split('|').map(s=>{const[k,...v]=s.split(' ');return[k,v]}))}));
/* compara as respostas; quem erra um teste forte perde mais do que quem erra a cor */
/* no empate, ouro nunca passa na frente de pirita, calcopirita ou outro */
function pedraAchar(R){const k=PQ.filter(q=>R[q[0]]);if(!k.length)return[];
 return PD.map(m=>{let s=0,mx=0,ok=[],no=[];for(const q of k){mx+=q[2];if(m.r[q[0]].includes(R[q[0]])){s+=q[2]+(m.r[q[0]].length===1?.2:0);ok.push(q[0])}else{s-=q[2];no.push(q[0])}}return{m,s:s/mx,ok,no}}).sort((a,b)=>Math.abs(b.s-a.s)>1e-9?b.s-a.s:(a.m.n==='Ouro')-(b.m.n==='Ouro'))}
function pedra(R={}){
 abre(`<h2>Identificar rocha ou mineral</h2><p class="n">Responda o que souber e pule o resto. Quanto mais testes, melhor. Funciona sem internet.</p>${PQ.map(([k,t,,o,d])=>`<label>${t}${d?`<br><span class="n">${d}</span>`:''}<select data-p="${k}"><option value="">Não sei, pular</option>${Object.entries(o).map(([v,n])=>`<option value="${v}"${R[k]===v?' selected':''}>${n}</option>`).join('')}</select></label>`).join('')}<div class="b"><button class="f" id="pv">Ver o que pode ser</button><button data-x>Fechar</button></div>`);
 $('dl').scrollTop=0;
 $('pv').onclick=()=>{const r={};$('dl').querySelectorAll('[data-p]').forEach(s=>{if(s.value)r[s.dataset.p]=s.value});if(Object.keys(r).length<3)return alert('Responda pelo menos 3 perguntas.');pedraVer(r)}}
function pedraVer(R){const n=Object.keys(R).length,L=pedraAchar(R).filter(x=>x.s>.2).slice(0,5),pq=k=>PQ.find(q=>q[0]===k)[1].replace('?','').toLowerCase(),
 falta=PQ.filter(q=>!R[q[0]]).sort((a,b)=>b[2]-a[2]).slice(0,2).map(q=>q[1]);
 abre(`<h2>Pode ser</h2>${L.map((x,i)=>`<div class="l"><b>${i+1}. ${e(x.m.n)}</b> <span class="n">${x.m.g}, combina em ${x.ok.length} de ${n} testes</span><br>${e(x.m.h)}${x.no.length?`<br><span class="n">Não combinou: ${e(x.no.map(pq).join('; '))}.</span>`:''}</div>`).join('')||'<p>Nenhuma rocha ou mineral da lista combinou bem. Repita os testes numa parte limpa.</p>'}${falta.length?`<p>Para acertar mais, teste também: <b>${e(falta.join(' '))}</b></p>`:''}<p class="n">É uma indicação de campo, não um laudo. Teor e valor, só com análise de laboratório.</p><div class="b">${L.length?'<button class="f" id="pg">Guardar como amostra no mapa</button>':''}<button id="pr">Mudar respostas</button><button data-x>Fechar</button></div>`);
 $('dl').scrollTop=0;$('pr').onclick=()=>pedra(R);
 if(L.length)$('pg').onclick=()=>onde((g,ac,al)=>{
  const nota='Pode ser: '+L.slice(0,3).map(x=>x.m.n).join(', ')+'.\nTestes: '+PQ.filter(q=>R[q[0]]).map(q=>q[1].replace('?',': ')+q[3][R[q[0]]]).join('; ')+'.';
  ficha({id:id(),w:T.id,k:'pt',nome:'Amostra '+(itens.filter(i=>i.k==='pt'&&i.tipo==='Amostra').reduce((m,i,n)=>Math.max(m,n+1,+(/^Amostra (\d{1,6})$/.exec(i.nome)?.[1]||0)),0)+1),tipo:'Amostra',nota,p:g,ac,al,t:Date.now(),fotos:[]},true)},()=>pedraVer(R))}
