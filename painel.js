// ==========================================================================
// PAINEL DO DONO (painel.html). Só funciona depois do login.
// Precisa do dados.js carregado antes.
// ==========================================================================
let todosPedidosCache = {};

// (no painel não há tela de cliente; esta função existe só porque o código das bebidas a chama)
function renderizarBebidas() {}

// ==========================================================================
// CARNES E ACOMPANHAMENTOS CRIADOS PELO DONO
// ==========================================================================
let extrasRascunho = { carnes: {}, guarnicoes: {} };

function limparNomeExtra(texto) {
  return String(texto || "")
    .replace(/\|/g, " ")
    .replace(/\s*[,;]\s*/g, " - ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}


function sincronizarExtrasDoPainel() {
  [["carnes", "adm-carne-extra"], ["guarnicoes", "adm-guarnicao-extra"]].forEach(([tipo, nomeCampo]) => {
    document.querySelectorAll(`input[name="${nomeCampo}"]`).forEach((caixa) => {
      if (extrasRascunho[tipo] && extrasRascunho[tipo][caixa.value]) extrasRascunho[tipo][caixa.value].ativo = !!caixa.checked;
    });
  });
}

function renderizarExtrasAdmin(tipo) {
  const box = document.getElementById(`admin-extras-${tipo}`);
  if (!box) return;
  const nomeCampo = tipo === "carnes" ? "adm-carne-extra" : "adm-guarnicao-extra";
  const itens = listaExtras(tipo, extrasRascunho);
  box.innerHTML = itens.length
    ? `<div style="font-weight:bold; color:#198754; margin-bottom:4px;">✅ Adicionados por você (${itens.length}):</div>` +
      itens.map((i) => `
        <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px;">
          <label class="check-item" style="flex:1; margin:0;"><input type="checkbox" name="${nomeCampo}" value="${esc(i.id)}" ${i.ativo ? "checked" : ""}> ${esc(nomeExibicaoExtra(i))}</label>
          <button type="button" onclick="editarItem('${tipo}', 'extra', '${esc(i.id)}')" title="Editar" style="background:#ffc107; border:none; border-radius:4px; padding:4px 8px; cursor:pointer;">✏️</button>
          <button type="button" onclick="removerItemExtra('${tipo}', '${esc(i.id)}')" title="Apagar da lista" style="background:#dc3545; color:#fff; border:none; border-radius:4px; padding:4px 8px; cursor:pointer;">🗑️</button>
        </div>`).join("")
    : "";
}

function adicionarItemExtra(tipo) {
  const campoNome = document.getElementById(tipo === "carnes" ? "novo-carne-nome" : "novo-guarnicao-nome");
  const campoPreco = tipo === "carnes" ? document.getElementById("novo-carne-preco") : null;
  const nome = limparNomeExtra(campoNome.value);
  if (!nome) {
    alert("Digite o nome primeiro.");
    return;
  }

  let preco = 0;
  const textoPreco = campoPreco ? String(campoPreco.value || "").trim() : "";
  if (textoPreco) {
    const v = lerValorEmReais(textoPreco);
    if (v === null || v < 0) {
      alert("Valor extra inválido. Escreva só o valor, por exemplo 3,00 (ou deixe em branco).");
      return;
    }
    preco = Math.round(v * 100) / 100;
  }

  const chave = chaveNomeExtra(nome);
  const jaExiste = BANCO_OPCOES[tipo].flatMap((orig) => [orig, itemBase(tipo, orig, ajustesRascunho).exibicao])
    .concat(listaExtras(tipo, extrasRascunho).map(nomeExibicaoExtra))
    .some((x) => chaveNomeExtra(x) === chave);
  if (jaExiste) {
    alert("Esse item já existe na lista. Procure por ele e marque a caixinha.");
    return;
  }

  sincronizarExtrasDoPainel();
  const id = "x" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  extrasRascunho[tipo][id] = preco > 0 ? { nome, preco, ativo: true } : { nome, ativo: true };
  campoNome.value = "";
  if (campoPreco) campoPreco.value = "";
  renderizarExtrasAdmin(tipo);
  campoNome.focus();
}

function removerItemExtra(tipo, id) {
  const item = extrasRascunho[tipo] && extrasRascunho[tipo][id];
  if (!item) return;
  if (!confirm(`Apagar "${item.nome}" da lista? Para ele voltar, será preciso adicionar de novo.`)) return;
  sincronizarExtrasDoPainel();
  delete extrasRascunho[tipo][id];
  if (edicaoAtual && edicaoAtual.origem === "extra" && edicaoAtual.ref === id) {
    edicaoAtual = null;
    renderizarEditorAdmin(tipo);
  }
  renderizarExtrasAdmin(tipo);
}

// ==========================================================================
// EDITAR ITENS (nome e valor extra)
// ==========================================================================
let ajustesRascunho = { carnes: {}, guarnicoes: {} };
let edicaoAtual = null;

function renderizarListaBaseAdmin(tipo, usarSalvo) {
  const box = document.getElementById(tipo === "carnes" ? "admin-box-carnes" : "admin-box-guarnicoes");
  if (!box) return;
  const nomeCampo = tipo === "carnes" ? "adm-carne" : "adm-guarnicao";
  let marcados = new Set(cardapioDia[tipo === "carnes" ? "carnesAtivas" : "guarnicoesAtivas"] || []);
  if (!usarSalvo) {
    const atuais = Array.from(document.querySelectorAll(`input[name="${nomeCampo}"]`));
    if (atuais.length) marcados = new Set(atuais.filter((i) => i.checked).map((i) => parseInt(i.value)));
  }
  box.innerHTML = BANCO_OPCOES[tipo].map((original, idx) => {
    const info = itemBase(tipo, original, ajustesRascunho);
    return `<div style="display:flex; align-items:center; gap:4px;">
      <label class="check-item" style="flex:1; margin:0;"><input type="checkbox" name="${nomeCampo}" value="${idx}" ${marcados.has(idx) ? "checked" : ""}> ${esc(info.exibicao)}${info.editado ? ' <small style="color:#fd7e14;">(editado)</small>' : ""}</label>
      <button type="button" onclick="editarItem('${tipo}', 'base', ${idx})" title="Editar este item" style="background:none; border:none; cursor:pointer; font-size:0.95rem;">✏️</button>
    </div>`;
  }).join("");
}

function dadosDoEditor() {
  const { tipo, origem, ref } = edicaoAtual;
  if (origem === "base") {
    const original = BANCO_OPCOES[tipo][ref];
    if (!original) return null;
    const info = itemBase(tipo, original, ajustesRascunho);
    return { titulo: original, nome: info.nome, preco: info.preco, editado: info.editado };
  }
  const item = extrasRascunho[tipo] && extrasRascunho[tipo][ref];
  return item ? { titulo: null, nome: item.nome, preco: Number(item.preco) || 0, editado: false } : null;
}

function renderizarEditorAdmin(tipo) {
  const box = document.getElementById(`admin-editor-${tipo}`);
  if (!box) return;
  if (!edicaoAtual || edicaoAtual.tipo !== tipo) { box.innerHTML = ""; return; }
  const d = dadosDoEditor();
  if (!d) { edicaoAtual = null; box.innerHTML = ""; return; }

  const campo = "padding: 9px; border: 1px solid #ccc; border-radius: 4px; font-size: 0.9rem;";
  const enter = `onkeydown="if(event.key==='Enter'){event.preventDefault();aplicarEdicao('${tipo}');}"`;
  const botao = (cor) => `background:${cor}; color:#fff; border:none; border-radius:4px; padding:8px 14px; font-weight:bold; cursor:pointer;`;
  box.innerHTML = `
    <div style="background:#fff3cd; border:1px solid #ffda6a; border-radius:6px; padding:10px; margin-bottom:10px;">
      <strong>✏️ Editando${d.titulo ? ": " + esc(d.titulo) : " (item que você criou)"}</strong>
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">
        <input type="text" id="editor-nome-${tipo}" maxlength="80" value="${esc(d.nome)}" ${enter} style="flex:2 1 190px; ${campo}">
        ${tipo === "carnes" ? `<input type="text" id="editor-preco-${tipo}" inputmode="decimal" value="${d.preco > 0 ? d.preco.toFixed(2).replace(".", ",") : ""}" placeholder="Valor extra R$ (opcional)" ${enter} style="flex:1 1 130px; ${campo}">` : ""}
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
        <button type="button" onclick="aplicarEdicao('${tipo}')" style="${botao("#198754")}">✔ Aplicar edição</button>
        ${d.editado ? `<button type="button" onclick="restaurarItemBase('${tipo}')" style="${botao("#fd7e14")}">↩️ Voltar ao original</button>` : ""}
        <button type="button" onclick="cancelarEdicao('${tipo}')" style="${botao("#6c757d")}">Cancelar</button>
      </div>
      <small style="color:#664d03;">Depois de aplicar, clique em <strong>Salvar Alterações</strong> no fim da tela para os clientes verem.</small>
    </div>`;
}

function editarItem(tipo, origem, ref) {
  sincronizarExtrasDoPainel();
  edicaoAtual = { tipo, origem, ref };
  renderizarEditorAdmin(tipo);
  renderizarEditorAdmin(tipo === "carnes" ? "guarnicoes" : "carnes");
  const campo = document.getElementById(`editor-nome-${tipo}`);
  if (campo) {
    if (campo.scrollIntoView) campo.scrollIntoView({ block: "center" });
    campo.focus();
    if (campo.select) campo.select();
  }
}

function cancelarEdicao(tipo) {
  edicaoAtual = null;
  renderizarEditorAdmin(tipo);
}

function aplicarEdicao(tipo) {
  if (!edicaoAtual || edicaoAtual.tipo !== tipo) return;
  const nome = limparNomeExtra(document.getElementById(`editor-nome-${tipo}`).value);
  if (!nome) {
    alert("O nome não pode ficar vazio.");
    return;
  }

  let preco = 0;
  if (tipo === "carnes") {
    const texto = String(document.getElementById(`editor-preco-${tipo}`).value || "").trim();
    if (texto) {
      const v = lerValorEmReais(texto);
      if (v === null || v < 0) {
        alert("Valor extra inválido. Escreva só o valor, por exemplo 3,00 (ou deixe em branco).");
        return;
      }
      preco = Math.round(v * 100) / 100;
    }
  }

  const { origem, ref } = edicaoAtual;
  const chave = chaveNomeExtra(nome);
  const outros = [];
  BANCO_OPCOES[tipo].forEach((orig, idx) => {
    if (origem === "base" && idx === ref) return;
    outros.push(orig, itemBase(tipo, orig, ajustesRascunho).exibicao);
  });
  listaExtras(tipo, extrasRascunho).forEach((x) => {
    if (origem === "extra" && x.id === ref) return;
    outros.push(nomeExibicaoExtra(x));
  });
  if (outros.some((x) => chaveNomeExtra(x) === chave)) {
    alert("Já existe outro item com esse nome.");
    return;
  }

  sincronizarExtrasDoPainel();
  if (origem === "base") {
    const original = BANCO_OPCOES[tipo][ref];
    const padrao = itemBase(tipo, original, {});
    if (nome === padrao.nome && (tipo !== "carnes" || preco === padrao.preco)) {
      delete ajustesRascunho[tipo][chaveAjuste(original)];
    } else {
      ajustesRascunho[tipo][chaveAjuste(original)] = tipo === "carnes" ? { nome, preco } : { nome };
    }
  } else {
    const item = extrasRascunho[tipo][ref];
    if (!item) return;
    item.nome = nome;
    if (tipo === "carnes" && preco > 0) item.preco = preco; else delete item.preco;
  }

  edicaoAtual = null;
  renderizarEditorAdmin(tipo);
  renderizarExtrasAdmin(tipo);
  renderizarListaBaseAdmin(tipo, false);
}

function restaurarItemBase(tipo) {
  if (!edicaoAtual || edicaoAtual.tipo !== tipo || edicaoAtual.origem !== "base") return;
  delete ajustesRascunho[tipo][chaveAjuste(BANCO_OPCOES[tipo][edicaoAtual.ref])];
  edicaoAtual = null;
  renderizarEditorAdmin(tipo);
  renderizarListaBaseAdmin(tipo, false);
}

// ==========================================================================
// BEBIDAS ESGOTADAS
// ==========================================================================

function renderizarBebidasAdmin() {
  const box = document.getElementById("admin-lista-bebidas");
  if (!box) return;
  const esgotadas = BANCO_BEBIDAS_CATEGORIZADO.reduce((soma, g) => soma + g.itens.filter(bebidaEsgotada).length, 0);
  const resumo = document.getElementById("admin-resumo-bebidas");
  if (resumo) resumo.innerHTML = esgotadas ? `🚫 ${esgotadas} bebida${esgotadas > 1 ? "s" : ""} esgotada${esgotadas > 1 ? "s" : ""} agora` : "✅ Todas as bebidas estão disponíveis";

  box.innerHTML = BANCO_BEBIDAS_CATEGORIZADO.map((g) => `
    <h3 style="font-size:0.95rem; color:#d9381e; margin:14px 0 6px; border-bottom:2px solid #f2f2f2; padding-bottom:4px;">${esc(g.categoria)}</h3>
    ${g.itens.map((b) => {
      const e = bebidaEsgotada(b);
      return `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:7px 0; border-bottom:1px solid #f1f1f1;">
        <div style="flex:1 1 auto;"><strong${e ? ' style="color:#999; text-decoration:line-through;"' : ""}>${esc(b.nome)}</strong>
          <div style="margin-top:4px; display:flex; align-items:center; gap:4px; flex-wrap:wrap;">
            <small style="color:#666;">R$</small>
            <input type="text" class="preco-bebida-input" inputmode="decimal" value="${precoParaCampo(precoDaBebida(b))}" onchange="salvarPrecoBebida(${b.id}, this.value)" onkeydown="if(event.key==='Enter'){this.blur();}" style="width:80px; padding:5px; border:1px solid ${precoDaBebida(b) !== b.preco ? "#fd7e14" : "#ccc"}; border-radius:4px;">
            ${precoDaBebida(b) !== b.preco ? `<small style="color:#fd7e14;">(original ${precoParaCampo(b.preco)})</small> <button type="button" onclick="salvarPrecoBebida(${b.id}, '')" style="background:none; border:1px solid #adb5bd; border-radius:4px; font-size:0.75rem; padding:3px 6px; cursor:pointer;">↩ original</button>` : ""}
          </div>
        </div>
        <button type="button" onclick="alternarBebidaEsgotada(${b.id})" style="min-width:150px; background:${e ? "#dc3545" : "#198754"}; color:#fff; border:none; border-radius:5px; padding:8px 10px; font-weight:bold; cursor:pointer;">${e ? "🚫 ESGOTADA (liberar)" : "✅ Disponível (travar)"}</button>
      </div>`;
    }).join("")}`).join("");
}

// ---- aba Preços (marmitas, feijoada, kit, combos, fit, adicionais) ----
function renderizarPrecosAdmin() {
  const box = document.getElementById("admin-lista-precos");
  if (!box) return;
  const grupos = [];
  PRECOS_EDITAVEIS.forEach((p) => { if (!grupos.includes(p.grupo)) grupos.push(p.grupo); });
  box.innerHTML = grupos.map((g) => `
    <h3 style="font-size:0.95rem; color:#d9381e; margin:14px 0 6px; border-bottom:2px solid #f2f2f2; padding-bottom:4px;">${esc(g)}</h3>
    ${PRECOS_EDITAVEIS.filter((p) => p.grupo === g).map((p) => {
      const atual = precoDe(p.chave);
      const mudou = atual !== p.padrao;
      return `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:7px 0; border-bottom:1px solid #f1f1f1; flex-wrap:wrap;">
        <strong style="flex:1 1 190px;">${esc(p.nome)}</strong>
        <div style="display:flex; align-items:center; gap:4px; flex-wrap:wrap;">
          <small style="color:#666;">R$</small>
          <input type="text" class="preco-item-input" inputmode="decimal" value="${precoParaCampo(atual)}" onchange="salvarPrecoItem('${p.chave}', this.value)" onkeydown="if(event.key==='Enter'){this.blur();}" style="width:80px; padding:5px; border:1px solid ${mudou ? "#fd7e14" : "#ccc"}; border-radius:4px;">
          ${mudou ? `<small style="color:#fd7e14;">(original ${precoParaCampo(p.padrao)})</small> <button type="button" onclick="salvarPrecoItem('${p.chave}', '')" style="background:none; border:1px solid #adb5bd; border-radius:4px; font-size:0.75rem; padding:3px 6px; cursor:pointer;">↩ original</button>` : ""}
        </div>
      </div>`;
    }).join("")}
  `).join("");
}

function salvarPrecoItem(chave, texto) {
  const item = PRECOS_EDITAVEIS.find((p) => p.chave === chave);
  if (!item) return;
  cardapioDia.precos = cardapioDia.precos || {};
  const anterior = cardapioDia.precos[chave];
  const limpo = String(texto || "").trim();
  let novo = null; // null = voltar ao preço original
  if (limpo) {
    const v = lerValorEmReais(limpo);
    if (v === null || v <= 0 || v >= 1000) {
      alert("Preço inválido. Escreva só o valor, por exemplo 25,00.");
      renderizarPrecosAdmin();
      return;
    }
    novo = Math.round(v * 100) / 100;
    if (novo === item.padrao) novo = null;
  }
  const ref = database.ref(`cardapioDia/precos/${chave}`);
  const pedido = novo === null ? ref.remove() : ref.set(novo);
  if (novo === null) delete cardapioDia.precos[chave]; else cardapioDia.precos[chave] = novo;
  renderizarPrecosAdmin();
  Promise.resolve(pedido).catch((erro) => {
    if (anterior === undefined) delete cardapioDia.precos[chave]; else cardapioDia.precos[chave] = anterior;
    renderizarPrecosAdmin();
    alert("Não foi possível salvar o preço. Confira a internet e tente de novo. (" + erro.message + ")");
  });
}

function salvarPrecoBebida(id, texto) {
  const bebida = BANCO_BEBIDAS_CATEGORIZADO.flatMap((g) => g.itens).find((b) => b.id === id);
  if (!bebida) return;
  const chave = "b" + id;
  cardapioDia.precosBebidas = cardapioDia.precosBebidas || {};
  const anterior = cardapioDia.precosBebidas[chave];
  const limpo = String(texto || "").trim();
  let novo = null; // null = voltar ao preço original
  if (limpo) {
    const v = lerValorEmReais(limpo);
    if (v === null || v <= 0 || v >= 1000) {
      alert("Preço inválido. Escreva só o valor, por exemplo 6,00.");
      renderizarBebidasAdmin();
      return;
    }
    novo = Math.round(v * 100) / 100;
    if (novo === bebida.preco) novo = null;
  }
  const ref = database.ref(`cardapioDia/precosBebidas/${chave}`);
  const pedido = novo === null ? ref.remove() : ref.set(novo);
  if (novo === null) delete cardapioDia.precosBebidas[chave]; else cardapioDia.precosBebidas[chave] = novo;
  renderizarBebidasAdmin();
  renderizarBebidas();
  Promise.resolve(pedido).catch((erro) => {
    if (anterior === undefined) delete cardapioDia.precosBebidas[chave]; else cardapioDia.precosBebidas[chave] = anterior;
    renderizarBebidasAdmin();
    renderizarBebidas();
    alert("Não foi possível salvar o preço. Confira a internet e tente de novo. (" + erro.message + ")");
  });
}

function alternarBebidaEsgotada(id) {
  const bebida = BANCO_BEBIDAS_CATEGORIZADO.flatMap((g) => g.itens).find((b) => b.id === id);
  if (!bebida) return;
  const chave = "b" + id;
  const estavaEsgotada = bebidaEsgotada(bebida);
  cardapioDia.bebidasEsgotadas = cardapioDia.bebidasEsgotadas || {};
  const ref = database.ref(`cardapioDia/bebidasEsgotadas/${chave}`);
  const pedido = estavaEsgotada ? ref.remove() : ref.set(true);
  if (estavaEsgotada) delete cardapioDia.bebidasEsgotadas[chave]; else cardapioDia.bebidasEsgotadas[chave] = true;
  renderizarBebidasAdmin();
  renderizarBebidas();
  Promise.resolve(pedido).catch((erro) => {
    if (estavaEsgotada) cardapioDia.bebidasEsgotadas[chave] = true; else delete cardapioDia.bebidasEsgotadas[chave];
    renderizarBebidasAdmin();
    renderizarBebidas();
    alert("Não foi possível salvar. Confira a internet e tente de novo. (" + erro.message + ")");
  });
}

function liberarTodasBebidas() {
  if (!cardapioDia.bebidasEsgotadas || !Object.keys(cardapioDia.bebidasEsgotadas).length) {
    alert("Nenhuma bebida está esgotada.");
    return;
  }
  if (!confirm("Liberar TODAS as bebidas para os clientes pedirem?")) return;
  cardapioDia.bebidasEsgotadas = {};
  database.ref("cardapioDia/bebidasEsgotadas").remove().catch((erro) => alert("Não foi possível salvar: " + erro.message));
  renderizarBebidasAdmin();
  renderizarBebidas();
}

// ============================================================
// MEUS PRATOS (CATÁLOGO DO DONO): especiais e sugestões com foto
// catalogoPratos/<id> = { tipo: "especial" | "sugestao", nome, desc, preco, mini, criadoEm }
// fotosPratos/<id>    = "data:image/jpeg;base64,..." (foto já reduzida no celular)
// A foto fica separada para o cardápio continuar leve: o cliente só baixa a do prato de hoje.
// ============================================================
let catalogoPratos = {};
let catalogoEspecialRascunho = null;   // { id, nome } escolhido em "Usar hoje" (ainda não salvo)
let catalogoSugestaoRascunho = null;   // { id } escolhido em "Usar hoje" (ainda não salvo)
let textoSugestaoAoAbrir = "";
let catalogoEdicaoId = null;
let catalogoFotoNova = null;           // { foto, mini } da foto escolhida no formulário
let catalogoProcessandoFoto = false;
let catalogoSalvando = false;
let catalogoEscutando = false;

// Reduz a foto no próprio celular antes de enviar (foto de câmera tem vários MB)
function reduzirImagem(arquivo, ladoMax, qualidade) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(arquivo);
    const img = new Image();
    img.onload = () => {
      try {
        let w = img.naturalWidth;
        let h = img.naturalHeight;
        if (!w || !h) throw new Error("Imagem vazia.");
        const escala = Math.min(1, ladoMax / Math.max(w, h));
        w = Math.max(1, Math.round(w * escala));
        h = Math.max(1, Math.round(h * escala));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg", qualidade));
      } catch (erro) {
        URL.revokeObjectURL(url);
        reject(erro);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Não foi possível abrir essa imagem. Tente outra foto."));
    };
    img.src = url;
  });
}

async function prepararFotoDoPrato(arquivo) {
  const tentativas = [[900, 0.8], [900, 0.7], [800, 0.6], [700, 0.55]];
  let foto = "";
  for (const [lado, qualidade] of tentativas) {
    foto = await reduzirImagem(arquivo, lado, qualidade);
    if (foto.length <= 160000) break;
  }
  if (foto.length > 400000) throw new Error("A foto ficou grande demais. Tente outra.");
  const mini = await reduzirImagem(arquivo, 96, 0.6);
  return { foto, mini };
}

function catAviso(texto, cor) {
  const el = document.getElementById("cat-aviso");
  if (!el) return;
  el.style.color = cor || "#555";
  el.textContent = texto || "";
}

function prepararCatalogoPratosAdmin() {
  textoSugestaoAoAbrir = document.getElementById("admin-desc-sugestao").value;
  catalogoEspecialRascunho = null;
  catalogoSugestaoRascunho = null;

  if (!document.getElementById("admin-catalogo-pratos")) {
    const ancora = document.getElementById("admin-desc-especial").parentNode;
    const box = document.createElement("div");
    box.id = "admin-catalogo-pratos";
    box.style.cssText = "background:#fff7e6; border:1px solid #ffd591; border-radius:8px; padding:12px; margin-bottom:15px;";
    box.innerHTML = `
      <h3 style="font-size:1rem; color:#d9381e; margin:0 0 4px 0;">🍽️ Meus Pratos (cadastre com foto)</h3>
      <p style="font-size:0.82rem; color:#555; margin:0 0 10px 0;">Cadastre um prato novo <strong>uma vez só</strong>, com nome, descrição e foto. Ele fica salvo aqui e, nos outros dias, é só clicar em <strong>Usar hoje</strong>.</p>

      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
        <select id="cat-tipo" style="flex:1 1 200px; padding:9px; border:1px solid #ccc; border-radius:4px; font-size:0.9rem;">
          <option value="especial">⭐ Especial do Dia</option>
          <option value="sugestao">👨‍🍳 Sugestão do Chef</option>
        </select>
        <input type="text" id="cat-preco" inputmode="decimal" placeholder="Preço R$ (ex: 38,00)" style="flex:1 1 140px; padding:9px; border:1px solid #ccc; border-radius:4px; font-size:0.9rem;">
      </div>
      <input type="text" id="cat-nome" maxlength="80" placeholder="Nome do prato (ex: Strogonoff de Frango)" style="width:100%; padding:9px; border:1px solid #ccc; border-radius:4px; font-size:0.9rem; margin-bottom:6px;">
      <input type="text" id="cat-desc" maxlength="200" placeholder="Descrição (o que vem no prato)" style="width:100%; padding:9px; border:1px solid #ccc; border-radius:4px; font-size:0.9rem; margin-bottom:6px;">

      <label style="display:block; font-size:0.85rem; font-weight:bold; margin-bottom:4px;">📷 Foto do prato:</label>
      <input type="file" id="cat-foto" accept="image/*" style="width:100%; margin-bottom:6px;">
      <img id="cat-preview" alt="Pré-visualização" style="display:none; width:100%; max-width:300px; height:150px; object-fit:cover; border-radius:8px; border:1px solid #ddd; margin-bottom:6px;">

      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" id="cat-btn-salvar" style="flex:2 1 180px; background:#28a745; color:#fff; border:none; border-radius:4px; padding:10px; font-weight:bold; cursor:pointer;">💾 Salvar prato</button>
        <button type="button" id="cat-btn-cancelar" style="display:none; flex:1 1 90px; background:#6c757d; color:#fff; border:none; border-radius:4px; padding:10px; font-weight:bold; cursor:pointer;">Cancelar</button>
      </div>
      <div id="cat-aviso" style="font-size:0.85rem; margin-top:6px; min-height:1em;"></div>

      <div id="cat-lista" style="margin-top:10px;"></div>
    `;
    ancora.insertAdjacentElement("afterend", box);

    const tipo = document.getElementById("cat-tipo");
    tipo.addEventListener("change", ajustarCampoPrecoCatalogo);
    ["cat-nome", "cat-desc", "cat-preco"].forEach((id) => {
      document.getElementById(id).addEventListener("keydown", (e) => {
        if (e.key === "Enter") e.preventDefault();
      });
    });
    document.getElementById("cat-foto").addEventListener("change", aoEscolherFotoDoPrato);
    document.getElementById("cat-btn-salvar").addEventListener("click", salvarPratoCatalogo);
    document.getElementById("cat-btn-cancelar").addEventListener("click", limparFormularioCatalogo);
    document.getElementById("cat-lista").addEventListener("click", aoClicarListaCatalogo);
    ajustarCampoPrecoCatalogo();
  }

  limparFormularioCatalogo();

  if (!catalogoEscutando) {
    catalogoEscutando = true;
    database.ref("catalogoPratos").on("value", (snap) => {
      catalogoPratos = snap.val() || {};
      renderizarListaCatalogo();
    }, (erro) => {
      catalogoEscutando = false;
      catAviso("Não consegui carregar os pratos salvos: " + erro.message, "#c00");
    });
  } else {
    renderizarListaCatalogo();
  }
}

function ajustarCampoPrecoCatalogo() {
  const tipo = document.getElementById("cat-tipo").value;
  const preco = document.getElementById("cat-preco");
  preco.style.display = tipo === "especial" ? "block" : "none";
  if (tipo === "especial" && !preco.value) preco.value = precoParaCampo(PRECO_ESPECIAL_PADRAO);
}

function limparFormularioCatalogo() {
  catalogoEdicaoId = null;
  catalogoFotoNova = null;
  document.getElementById("cat-tipo").value = "especial";
  document.getElementById("cat-tipo").disabled = false;
  document.getElementById("cat-nome").value = "";
  document.getElementById("cat-desc").value = "";
  document.getElementById("cat-preco").value = precoParaCampo(PRECO_ESPECIAL_PADRAO);
  document.getElementById("cat-foto").value = "";
  const prev = document.getElementById("cat-preview");
  prev.style.display = "none";
  prev.removeAttribute("src");
  document.getElementById("cat-btn-salvar").textContent = "💾 Salvar prato";
  document.getElementById("cat-btn-cancelar").style.display = "none";
  ajustarCampoPrecoCatalogo();
}

async function aoEscolherFotoDoPrato(evento) {
  const arquivo = evento.target.files && evento.target.files[0];
  if (!arquivo) return;
  if (arquivo.type && arquivo.type.indexOf("image/") !== 0) {
    catAviso("Esse arquivo não é uma foto.", "#c00");
    evento.target.value = "";
    return;
  }
  catalogoProcessandoFoto = true;
  catAviso("Preparando a foto...", "#555");
  try {
    catalogoFotoNova = await prepararFotoDoPrato(arquivo);
    const prev = document.getElementById("cat-preview");
    prev.src = catalogoFotoNova.foto;
    prev.style.display = "block";
    catAviso("Foto pronta (" + Math.round(catalogoFotoNova.foto.length * 0.75 / 1024) + " KB). No cardápio ela aparece cortada como na pré-visualização.", "#2e7d32");
  } catch (erro) {
    catalogoFotoNova = null;
    catAviso(erro.message || "Não consegui usar essa foto.", "#c00");
  }
  catalogoProcessandoFoto = false;
}

function salvarPratoCatalogo() {
  if (catalogoSalvando) return;
  if (catalogoProcessandoFoto) {
    catAviso("Espere a foto terminar de carregar e clique de novo.", "#c00");
    return;
  }
  const tipo = document.getElementById("cat-tipo").value === "sugestao" ? "sugestao" : "especial";
  const nome = document.getElementById("cat-nome").value.trim();
  const desc = document.getElementById("cat-desc").value.trim();
  if (nome.length < 2) {
    catAviso("Escreva o nome do prato.", "#c00");
    return;
  }

  let preco = 0;
  if (tipo === "especial") {
    const texto = document.getElementById("cat-preco").value.trim();
    const v = texto ? lerValorEmReais(texto) : PRECO_ESPECIAL_PADRAO;
    if (v === null || v <= 0) {
      catAviso("Preço inválido. Escreva só o valor, por exemplo 38,00.", "#c00");
      return;
    }
    preco = Math.round(v * 100) / 100;
  }

  const anterior = catalogoEdicaoId ? catalogoPratos[catalogoEdicaoId] : null;
  if (!catalogoFotoNova && !anterior) {
    catAviso("Escolha a foto do prato.", "#c00");
    return;
  }

  const id = catalogoEdicaoId || database.ref("catalogoPratos").push().key;
  const meta = {
    tipo: tipo,
    nome: nome,
    desc: desc,
    preco: preco,
    mini: catalogoFotoNova ? catalogoFotoNova.mini : (anterior && anterior.mini) || "",
    criadoEm: (anterior && anterior.criadoEm) || Date.now()
  };
  const gravar = { ["catalogoPratos/" + id]: meta };
  if (catalogoFotoNova) gravar["fotosPratos/" + id] = catalogoFotoNova.foto;

  catalogoSalvando = true;
  document.getElementById("cat-btn-salvar").disabled = true;
  catAviso("Salvando...", "#555");
  database.ref().update(gravar).then(() => {
    if (catalogoFotoNova) cacheFotosCatalogo[id] = catalogoFotoNova.foto;
    const editou = !!catalogoEdicaoId;
    limparFormularioCatalogo();
    catAviso(editou
      ? "Prato atualizado! Se ele está no cardápio de hoje, clique em Usar hoje e depois em Salvar Alterações."
      : "Prato salvo! Ele está na lista abaixo. Clique em Usar hoje quando quiser colocá-lo no cardápio.", "#2e7d32");
  }).catch((erro) => {
    catAviso("Não foi possível salvar: " + erro.message, "#c00");
  }).then(() => {
    catalogoSalvando = false;
    document.getElementById("cat-btn-salvar").disabled = false;
  });
}

function renderizarListaCatalogo() {
  const lista = document.getElementById("cat-lista");
  if (!lista) return;
  const ids = Object.keys(catalogoPratos).sort((a, b) =>
    String(catalogoPratos[a].nome || "").localeCompare(String(catalogoPratos[b].nome || ""), "pt-BR"));
  if (!ids.length) {
    lista.innerHTML = `<p style="font-size:0.85rem; color:#888; margin:0;">Nenhum prato cadastrado ainda.</p>`;
    return;
  }
  lista.innerHTML = `<strong style="font-size:0.9rem;">Pratos salvos:</strong>` + ids.map((id) => {
    const p = catalogoPratos[id];
    const ehEspecial = p.tipo !== "sugestao";
    const mini = typeof p.mini === "string" && p.mini.indexOf("data:image/") === 0
      ? `<img src="${esc(p.mini)}" alt="" style="width:52px; height:52px; object-fit:cover; border-radius:6px; flex:none;">`
      : `<div style="width:52px; height:52px; background:#eee; border-radius:6px; flex:none;"></div>`;
    const etiqueta = ehEspecial ? `⭐ Especial · ${esc(formatarReais(p.preco || PRECO_ESPECIAL_PADRAO))}` : "👨‍🍳 Sugestão do Chef";
    const emUso = (ehEspecial && cardapioDia.especialFotoId === id) || (!ehEspecial && cardapioDia.sugestaoFotoId === id)
      ? ` <span style="background:#28a745; color:#fff; border-radius:10px; padding:1px 7px; font-size:0.72rem;">no cardápio</span>` : "";
    return `
      <div style="display:flex; gap:8px; align-items:center; background:#fff; border:1px solid #eee; border-radius:8px; padding:6px; margin-top:6px;">
        ${mini}
        <div style="flex:1; min-width:0;">
          <div style="font-weight:bold; font-size:0.9rem; overflow-wrap:anywhere;">${esc(p.nome)}${emUso}</div>
          <div style="font-size:0.75rem; color:#666;">${etiqueta}</div>
        </div>
        <div style="display:flex; flex-direction:column; gap:4px; flex:none;">
          <button type="button" data-acao="usar" data-id="${esc(id)}" style="background:#28a745; color:#fff; border:none; border-radius:4px; padding:6px 8px; font-size:0.8rem; font-weight:bold; cursor:pointer;">✅ Usar hoje</button>
          <div style="display:flex; gap:4px;">
            <button type="button" data-acao="editar" data-id="${esc(id)}" style="flex:1; background:#0d6efd; color:#fff; border:none; border-radius:4px; padding:5px; font-size:0.8rem; cursor:pointer;">✏️</button>
            <button type="button" data-acao="excluir" data-id="${esc(id)}" style="flex:1; background:#dc3545; color:#fff; border:none; border-radius:4px; padding:5px; font-size:0.8rem; cursor:pointer;">🗑️</button>
          </div>
        </div>
      </div>`;
  }).join("");
}

function aoClicarListaCatalogo(evento) {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;
  const id = botao.getAttribute("data-id");
  if (!catalogoPratos[id]) return;
  const acao = botao.getAttribute("data-acao");
  if (acao === "usar") usarPratoCatalogo(id);
  if (acao === "editar") editarPratoCatalogo(id);
  if (acao === "excluir") excluirPratoCatalogo(id);
}

function usarPratoCatalogo(id) {
  const p = catalogoPratos[id];
  if (!p) return;
  if (p.tipo === "sugestao") {
    const campo = document.getElementById("admin-desc-sugestao");
    campo.value = p.nome + (p.desc ? ": " + p.desc : "");
    document.getElementById("admin-img-sugestao").value = "";
    const sel = document.getElementById("admin-select-sugestao");
    if (sel) sel.value = "";
    catalogoSugestaoRascunho = { id: id };
    catAviso("✅ \"" + p.nome + "\" escolhida como Sugestão do Chef. Agora clique em Salvar Alterações no fim da tela.", "#2e7d32");
    campo.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    const campo = document.getElementById("admin-desc-especial");
    campo.value = p.desc || "";
    document.getElementById("admin-img-especial").value = "";
    document.getElementById("admin-preco-especial").value = precoParaCampo(p.preco || PRECO_ESPECIAL_PADRAO);
    const sel = document.getElementById("admin-select-especial");
    if (sel) sel.value = "-1";
    catalogoEspecialRascunho = { id: id, nome: p.nome };
    catAviso("✅ \"" + p.nome + "\" escolhido como Especial do Dia. Agora clique em Salvar Alterações no fim da tela.", "#2e7d32");
    campo.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  renderizarListaCatalogo();
}

function editarPratoCatalogo(id) {
  const p = catalogoPratos[id];
  if (!p) return;
  limparFormularioCatalogo();
  catalogoEdicaoId = id;
  document.getElementById("cat-tipo").value = p.tipo === "sugestao" ? "sugestao" : "especial";
  document.getElementById("cat-tipo").disabled = true;
  document.getElementById("cat-nome").value = p.nome || "";
  document.getElementById("cat-desc").value = p.desc || "";
  document.getElementById("cat-preco").value = precoParaCampo(p.preco || PRECO_ESPECIAL_PADRAO);
  ajustarCampoPrecoCatalogo();
  document.getElementById("cat-btn-salvar").textContent = "💾 Salvar alterações do prato";
  document.getElementById("cat-btn-cancelar").style.display = "block";
  const prev = document.getElementById("cat-preview");
  if (cacheFotosCatalogo[id]) {
    prev.src = cacheFotosCatalogo[id];
    prev.style.display = "block";
  } else if (p.mini) {
    prev.src = p.mini;
    prev.style.display = "block";
    database.ref("fotosPratos/" + id).once("value").then((snap) => {
      const foto = snap.val();
      if (typeof foto === "string" && foto.indexOf("data:image/") === 0) {
        cacheFotosCatalogo[id] = foto;
        if (catalogoEdicaoId === id && !catalogoFotoNova) prev.src = foto;
      }
    }).catch(() => {});
  }
  catAviso("Editando \"" + p.nome + "\". Para trocar a foto, escolha outra; senão deixe como está.", "#555");
  document.getElementById("cat-nome").scrollIntoView({ behavior: "smooth", block: "center" });
}

function excluirPratoCatalogo(id) {
  const p = catalogoPratos[id];
  if (!p) return;
  const ativo = cardapioDia.especialFotoId === id || cardapioDia.sugestaoFotoId === id;
  const aviso = ativo ? "\n\nEle está no cardápio de hoje: o texto continua, mas a foto sai." : "";
  if (!confirm("Excluir o prato \"" + p.nome + "\" e a foto dele?" + aviso)) return;
  const gravar = { ["catalogoPratos/" + id]: null, ["fotosPratos/" + id]: null };
  if (cardapioDia.especialFotoId === id) gravar["cardapioDia/especialFotoId"] = "";
  if (cardapioDia.sugestaoFotoId === id) gravar["cardapioDia/sugestaoFotoId"] = "";
  database.ref().update(gravar).then(() => {
    delete cacheFotosCatalogo[id];
    if (catalogoEspecialRascunho && catalogoEspecialRascunho.id === id) catalogoEspecialRascunho = null;
    if (catalogoSugestaoRascunho && catalogoSugestaoRascunho.id === id) catalogoSugestaoRascunho = null;
    if (catalogoEdicaoId === id) limparFormularioCatalogo();
    catAviso("Prato excluído.", "#555");
  }).catch((erro) => {
    catAviso("Não foi possível excluir: " + erro.message, "#c00");
  });
}

function aplicarEspecialEscolhido(indice) {
  const especial = BANCO_ESPECIAIS[indice];
  if (!especial) return;
  catalogoEspecialRascunho = null;
  document.getElementById("admin-desc-especial").value = especial.desc;
  document.getElementById("admin-img-especial").value = especial.img;
  const campoPreco = document.getElementById("admin-preco-especial");
  if (campoPreco) campoPreco.value = precoParaCampo(especial.preco || PRECO_ESPECIAL_PADRAO);
}

// Monta o painel (antes era aberto por senha; agora só roda depois do login do Firebase)
function montarPainel() {
  {
    ativarAlertaPedidos();
    document.getElementById("admin-status").value = cardapioDia.statusLoja;
    {
      const h = horarioDaLoja();
      document.getElementById("admin-horario-abre").value = h.abre;
      document.getElementById("admin-horario-fecha").value = h.fecha;
      document.querySelectorAll(".admin-dia-aberto").forEach((c) => { c.checked = h.dias.includes(Number(c.value)); });
    }

    let checkFitAdmin = document.getElementById("admin-check-fit");
    let inputFitDesc = document.getElementById("admin-desc-fit");
    if (!checkFitAdmin) {
      const parent = document.getElementById("admin-status").parentNode;
      
      const labelCheckFit = document.createElement("label");
      labelCheckFit.style.display = "block";
      labelCheckFit.style.marginTop = "12px";
      labelCheckFit.style.marginBottom = "5px";
      labelCheckFit.innerHTML = `<input type="checkbox" id="admin-check-fit"> <strong>Disponibilizar Marmitinha Fit Hoje </strong>`;
      
      const labelDescFit = document.createElement("label");
      labelDescFit.style.display = "block";
      labelDescFit.style.fontSize = "0.85rem";
      labelDescFit.style.marginBottom = "10px";
      labelDescFit.innerHTML = `O que vem na Fit hoje:<br><input type="text" id="admin-desc-fit" style="width:100%; padding:6px; margin-top:3px;" placeholder="Ex: Frango Grelhado, Arroz Integral e Legumes">`;

      parent.appendChild(labelCheckFit);
      parent.appendChild(labelDescFit);
      checkFitAdmin = document.getElementById("admin-check-fit");
      inputFitDesc = document.getElementById("admin-desc-fit");
    }
    checkFitAdmin.checked = cardapioDia.fitAtiva !== false;
    inputFitDesc.value = cardapioDia.fitDesc || "";

    let checkComboPAdmin = document.getElementById("admin-check-combop");
    if (!checkComboPAdmin) {
      const parent = document.getElementById("admin-status").parentNode;
      const labelCheckP = document.createElement("label");
      labelCheckP.style.display = "block";
      labelCheckP.style.marginTop = "10px";
      labelCheckP.style.marginBottom = "8px";
      labelCheckP.innerHTML = `<input type="checkbox" id="admin-check-combop"> <strong>Disponibilizar COMBO DE PANQUECAS Hoje</strong>`;
      
      parent.appendChild(labelCheckP);
      checkComboPAdmin = document.getElementById("admin-check-combop");
    }
    checkComboPAdmin.checked = cardapioDia.comboPanquecaAtivo !== false;

    let checkComboCAdmin = document.getElementById("admin-check-combochar");
    if (!checkComboCAdmin) {
      const parentC = document.getElementById("admin-status").parentNode;
      const labelCheckC = document.createElement("label");
      labelCheckC.style.display = "block";
      labelCheckC.style.marginTop = "10px";
      labelCheckC.style.marginBottom = "8px";
      labelCheckC.innerHTML = `<input type="checkbox" id="admin-check-combochar"> <strong>Disponibilizar COMBO DE CHARUTO Hoje</strong>`;

      parentC.appendChild(labelCheckC);
      checkComboCAdmin = document.getElementById("admin-check-combochar");
    }
    checkComboCAdmin.checked = cardapioDia.comboCharutoAtivo !== false;

    let checkFeijoadaAdmin = document.getElementById("admin-check-feijoada");
    if (!checkFeijoadaAdmin) {
      const parent = document.getElementById("admin-status").parentNode;
      const labelCheckF = document.createElement("label");
      labelCheckF.style.display = "block";
      labelCheckF.style.marginTop = "10px";
      labelCheckF.style.marginBottom = "8px";
      labelCheckF.innerHTML = `<input type="checkbox" id="admin-check-feijoada"> <strong>Disponibilizar FEIJOADA Hoje</strong>`;
      
      parent.appendChild(labelCheckF);
      checkFeijoadaAdmin = document.getElementById("admin-check-feijoada");
    }
    checkFeijoadaAdmin.checked = cardapioDia.feijoadaAtiva === true;

    let checkKitFeijoadaAdmin = document.getElementById("admin-check-kit-feijoada");
    if (!checkKitFeijoadaAdmin) {
      const parent = document.getElementById("admin-status").parentNode;
      const labelCheckKit = document.createElement("label");
      labelCheckKit.style.display = "block";
      labelCheckKit.style.marginTop = "10px";
      labelCheckKit.style.marginBottom = "8px";
      labelCheckKit.innerHTML = `<input type="checkbox" id="admin-check-kit-feijoada"> <strong>Disponibilizar KIT FEIJOADA Hoje</strong>`;
      
      parent.appendChild(labelCheckKit);
      checkKitFeijoadaAdmin = document.getElementById("admin-check-kit-feijoada");
    }
    checkKitFeijoadaAdmin.checked = cardapioDia.kitFeijoadaAtivo === true;

    let checkSaladaAdmin = document.getElementById("admin-check-salada");
    if (!checkSaladaAdmin) {
      const campoSalada = document.getElementById("admin-desc-salada");
      const parent = campoSalada.parentNode;

      const labelCheck = document.createElement("label");
      labelCheck.style.display = "block";
      labelCheck.style.marginBottom = "8px";
      labelCheck.innerHTML = `<input type="checkbox" id="admin-check-salada"> <strong>Disponibilizar Opções de Salada Hoje</strong>`;
      
      parent.insertBefore(labelCheck, campoSalada);
      checkSaladaAdmin = document.getElementById("admin-check-salada");
    }

    checkSaladaAdmin.checked = cardapioDia.saladaAtiva !== false;
    document.getElementById("admin-desc-salada").value = cardapioDia.saladaDiaDesc || "";

    let checkSugestaoAdmin = document.getElementById("admin-check-sugestao");
    if (!checkSugestaoAdmin) {
      const campoSugestao = document.getElementById("admin-desc-sugestao");
      const parent = campoSugestao.parentNode;

      const labelCheckS = document.createElement("label");
      labelCheckS.style.display = "block";
      labelCheckS.style.marginBottom = "8px";
      labelCheckS.innerHTML = `<input type="checkbox" id="admin-check-sugestao"> <strong>Disponibilizar SUGESTÃO DO CHEF Hoje</strong>`;
      
      parent.insertBefore(labelCheckS, parent.firstChild);
      checkSugestaoAdmin = document.getElementById("admin-check-sugestao");
    }
    checkSugestaoAdmin.checked = cardapioDia.sugestaoAtiva !== false;

    let selectSugestaoAdmin = document.getElementById("admin-select-sugestao");
    if (!selectSugestaoAdmin) {
      const campoSugestao = document.getElementById("admin-desc-sugestao");
      const parent = campoSugestao.parentNode;

      const labelSelectS = document.createElement("label");
      labelSelectS.innerHTML = "<strong>Escolha a Sugestão do Chef:</strong>";
      labelSelectS.style.display = "block";

      selectSugestaoAdmin = document.createElement("select");
      selectSugestaoAdmin.id = "admin-select-sugestao";
      selectSugestaoAdmin.style.marginBottom = "8px";
      selectSugestaoAdmin.onchange = function() {
        if (this.value !== "") {
          document.getElementById("admin-desc-sugestao").value = this.value;
          catalogoSugestaoRascunho = null;
        }
      };

      parent.insertBefore(labelSelectS, campoSugestao);
      parent.insertBefore(selectSugestaoAdmin, campoSugestao);
    }

    selectSugestaoAdmin.innerHTML = `<option value="">-- Selecione uma Sugestao da Lista --</option>`;
    BANCO_SUGESTOES.forEach(s => {
      selectSugestaoAdmin.innerHTML += `<option value="${s}">${s}</option>`;
    });

    document.getElementById("admin-desc-sugestao").value = cardapioDia.sugestaoChef;
    document.getElementById("admin-img-sugestao").value = cardapioDia.sugestaoImg || "";

    let checkEspecialAdmin = document.getElementById("admin-check-especial");
    if (!checkEspecialAdmin) {
      const campoEspecial = document.getElementById("admin-desc-especial");
      const parent = campoEspecial.parentNode;

      const labelCheckE = document.createElement("label");
      labelCheckE.style.display = "block";
      labelCheckE.style.marginTop = "12px";
      labelCheckE.style.marginBottom = "8px";
      labelCheckE.innerHTML = `<input type="checkbox" id="admin-check-especial"> <strong>Disponibilizar ESPECIAL DO DIA Hoje</strong>`;
      
      parent.insertBefore(labelCheckE, parent.firstChild);
      checkEspecialAdmin = document.getElementById("admin-check-especial");
    }
    checkEspecialAdmin.checked = cardapioDia.especialAtivo !== false;

    let selectEspecialAdmin = document.getElementById("admin-select-especial");
    if (!selectEspecialAdmin) {
      const campoEspecial = document.getElementById("admin-desc-especial");
      const parent = campoEspecial.parentNode;
      
      const labelSelect = document.createElement("label");
      labelSelect.innerHTML = "<strong>Escolha o Especial de Hoje:</strong>";
      labelSelect.style.display = "block";
      labelSelect.style.marginTop = "10px";

      selectEspecialAdmin = document.createElement("select");
      selectEspecialAdmin.id = "admin-select-especial";
      selectEspecialAdmin.style.marginBottom = "8px";
      selectEspecialAdmin.onchange = function() {
        aplicarEspecialEscolhido(parseInt(this.value));
      };

      parent.insertBefore(labelSelect, campoEspecial);
      parent.insertBefore(selectEspecialAdmin, campoEspecial);
    }

    selectEspecialAdmin.innerHTML = `<option value="-1">-- Selecione um Especial da Lista --</option>`;
    BANCO_ESPECIAIS.forEach((e, idx) => {
      selectEspecialAdmin.innerHTML += `<option value="${idx}">${e.nome} - ${formatarReais(e.preco || PRECO_ESPECIAL_PADRAO)}</option>`;
    });

    document.getElementById("admin-desc-especial").value = cardapioDia.especialDia;
    document.getElementById("admin-img-especial").value = cardapioDia.especialImg || "";
    document.getElementById("admin-preco-especial").value = precoParaCampo(precoDoEspecialDoDia());
    document.getElementById("admin-preco-sugestao").value = precoParaCampo(precoDaSugestaoDoDia());

    let boxFeijoesAdmin = document.getElementById("admin-box-feijoes");
    if (!boxFeijoesAdmin) {
      const containerBases = document.getElementById("admin-box-bases");
      const subTitle = document.createElement("h3");
      subTitle.innerHTML = "Feijoes Especiais do Dia:";
      boxFeijoesAdmin = document.createElement("div");
      boxFeijoesAdmin.id = "admin-box-feijoes";
      boxFeijoesAdmin.className = "grid-checkboxes-admin";
      containerBases.parentNode.insertBefore(subTitle, containerBases);
      containerBases.parentNode.insertBefore(boxFeijoesAdmin, containerBases);
    }

    boxFeijoesAdmin.innerHTML = "";
    BANCO_OPCOES.feijoesEspeciais.forEach((f, idx) => {
      const checked = (cardapioDia.feijoesEspeciaisAtivos || []).includes(idx) ? 'checked' : '';
      boxFeijoesAdmin.innerHTML += `<label class="check-item"><input type="checkbox" name="adm-feijao" value="${idx}" ${checked}> ${f}</label>`;
    });

    const boxBases = document.getElementById("admin-box-bases");
    boxBases.innerHTML = "";
    BANCO_OPCOES.bases.forEach((b, idx) => {
      const checked = (cardapioDia.basesAtivas || []).includes(idx) ? 'checked' : '';
      boxBases.innerHTML += `<label class="check-item"><input type="checkbox" name="adm-base" value="${idx}" ${checked}> ${b}</label>`;
    });

    ajustesRascunho = JSON.parse(JSON.stringify(cardapioDia.ajustes || {}));
    ajustesRascunho.carnes = ajustesRascunho.carnes || {};
    ajustesRascunho.guarnicoes = ajustesRascunho.guarnicoes || {};
    edicaoAtual = null;
    renderizarListaBaseAdmin("carnes", true);
    renderizarListaBaseAdmin("guarnicoes", true);
    renderizarEditorAdmin("carnes");
    renderizarEditorAdmin("guarnicoes");

    extrasRascunho = JSON.parse(JSON.stringify(cardapioDia.extras || {}));
    extrasRascunho.carnes = extrasRascunho.carnes || {};
    extrasRascunho.guarnicoes = extrasRascunho.guarnicoes || {};
    renderizarExtrasAdmin("carnes");
    renderizarExtrasAdmin("guarnicoes");

    prepararCatalogoPratosAdmin();

    mudarAbaAdmin('config');
  }
}

function fecharAdmin() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function salvarDadosAdmin(event) {
  event.preventDefault();

  const campoPrecoEspecial = document.getElementById("admin-preco-especial");
  const textoPrecoEspecial = campoPrecoEspecial ? String(campoPrecoEspecial.value || "").trim() : "";
  let precoEspecialNovo = PRECO_ESPECIAL_PADRAO;
  if (textoPrecoEspecial) {
    const v = lerValorEmReais(textoPrecoEspecial);
    if (v === null || v <= 0) {
      alert("Preço do especial inválido. Escreva só o valor, por exemplo 38,00.");
      return;
    }
    precoEspecialNovo = Math.round(v * 100) / 100;
  }

  const campoPrecoSugestao = document.getElementById("admin-preco-sugestao");
  const textoPrecoSugestao = campoPrecoSugestao ? String(campoPrecoSugestao.value || "").trim() : "";
  let precoSugestaoNovo = PRECO_SUGESTAO_PADRAO;
  if (textoPrecoSugestao) {
    const v = lerValorEmReais(textoPrecoSugestao);
    if (v === null || v <= 0) {
      alert("Preço da Sugestão do Chef inválido. Escreva só o valor, por exemplo 25,00.");
      return;
    }
    precoSugestaoNovo = Math.round(v * 100) / 100;
  }

  const statusEscolhido = document.getElementById("admin-status").value;
  const horaAbre = document.getElementById("admin-horario-abre").value;
  const horaFecha = document.getElementById("admin-horario-fecha").value;
  const diasEscolhidos = Array.from(document.querySelectorAll(".admin-dia-aberto")).filter((c) => c.checked).map((c) => Number(c.value));
  if (statusEscolhido === "Automatico") {
    if (!horarioValido(horaAbre) || !horarioValido(horaFecha) || minutosDoHorario(horaAbre) >= minutosDoHorario(horaFecha)) {
      alert("Confira o horário do modo Automático: a hora de abrir precisa ser antes da hora de fechar.");
      return;
    }
    if (!diasEscolhidos.length) {
      alert("Marque pelo menos um dia da semana para o modo Automático.");
      return;
    }
  }
  cardapioDia.statusLoja = statusEscolhido;
  if (horarioValido(horaAbre)) cardapioDia.horarioAbre = horaAbre;
  if (horarioValido(horaFecha)) cardapioDia.horarioFecha = horaFecha;
  cardapioDia.diasAbertos = diasEscolhidos.length ? diasEscolhidos : HORARIO_PADRAO.dias;
  
  const checkFit = document.getElementById("admin-check-fit");
  const inputFit = document.getElementById("admin-desc-fit");
  cardapioDia.fitAtiva = checkFit ? checkFit.checked : true;
  cardapioDia.fitDesc = inputFit ? inputFit.value : "";

  const checkComboP = document.getElementById("admin-check-combop");
  cardapioDia.comboPanquecaAtivo = checkComboP ? checkComboP.checked : true;

  const checkComboC = document.getElementById("admin-check-combochar");
  cardapioDia.comboCharutoAtivo = checkComboC ? checkComboC.checked : true;

  const checkSugestao = document.getElementById("admin-check-sugestao");
  cardapioDia.sugestaoAtiva = checkSugestao ? checkSugestao.checked : true;

  const checkEspecial = document.getElementById("admin-check-especial");
  cardapioDia.especialAtivo = checkEspecial ? checkEspecial.checked : true;

  cardapioDia.feijoadaAtiva = document.getElementById("admin-check-feijoada").checked;
  const checkKitFeijoada = document.getElementById("admin-check-kit-feijoada");
  cardapioDia.kitFeijoadaAtivo = checkKitFeijoada ? checkKitFeijoada.checked : false;

  cardapioDia.saladaAtiva = document.getElementById("admin-check-salada").checked;
  cardapioDia.saladaDiaDesc = document.getElementById("admin-desc-salada").value;
  cardapioDia.sugestaoChef = document.getElementById("admin-desc-sugestao").value;
  cardapioDia.sugestaoImg = document.getElementById("admin-img-sugestao").value;
  
  const selectEspecial = document.getElementById("admin-select-especial");
  const idxEspecial = selectEspecial ? parseInt(selectEspecial.value) : -1;
  if (idxEspecial >= 0) {
    cardapioDia.especialNome = BANCO_ESPECIAIS[idxEspecial].nome;
    cardapioDia.especialFotoId = "";
  } else if (catalogoEspecialRascunho) {
    cardapioDia.especialNome = catalogoEspecialRascunho.nome;
    cardapioDia.especialFotoId = catalogoEspecialRascunho.id;
  }

  if (catalogoSugestaoRascunho) {
    cardapioDia.sugestaoFotoId = catalogoSugestaoRascunho.id;
  } else if (!cardapioDia.sugestaoFotoId) {
    cardapioDia.sugestaoFotoId = "";
  } else if (document.getElementById("admin-desc-sugestao").value !== textoSugestaoAoAbrir) {
    // o dono digitou/escolheu outro texto: a foto do prato antigo não vale mais
    cardapioDia.sugestaoFotoId = "";
  }

  cardapioDia.especialDia = document.getElementById("admin-desc-especial").value;
  cardapioDia.especialImg = document.getElementById("admin-img-especial").value;
  cardapioDia.especialPreco = precoEspecialNovo;
  cardapioDia.sugestaoPreco = precoSugestaoNovo;

  cardapioDia.feijoesEspeciaisAtivos = Array.from(document.querySelectorAll('input[name="adm-feijao"]:checked')).map(i => parseInt(i.value));
  cardapioDia.basesAtivas = Array.from(document.querySelectorAll('input[name="adm-base"]:checked')).map(i => parseInt(i.value));
  cardapioDia.carnesAtivas = Array.from(document.querySelectorAll('input[name="adm-carne"]:checked')).map(i => parseInt(i.value));
  cardapioDia.guarnicoesAtivas = Array.from(document.querySelectorAll('input[name="adm-guarnicao"]:checked')).map(i => parseInt(i.value));

  sincronizarExtrasDoPainel();
  cardapioDia.extras = extrasRascunho;
  cardapioDia.ajustes = ajustesRascunho;

  database.ref("cardapioDia").set(cardapioDia)
    .then(() => {
      fecharAdmin();
      alert("Cardápio do dia atualizado EM TEMPO REAL para todos os computadores e clientes!");
    })
    .catch((error) => {
      alert("Erro ao salvar na nuvem: " + error.message);
    });
}

function mudarAbaAdmin(aba) {
  const abas = {
    config: ["aba-admin-config", "btn-aba-config", "#d9381e"],
    bebidas: ["aba-admin-bebidas", "btn-aba-bebidas", "#0d6efd"],
    precos: ["aba-admin-precos", "btn-aba-precos", "#fd7e14"],
    relatorio: ["aba-admin-relatorio", "btn-aba-relatorio", "#28a745"]
  };
  Object.keys(abas).forEach((nome) => {
    const [idDiv, idBtn, cor] = abas[nome];
    document.getElementById(idDiv).style.display = nome === aba ? "block" : "none";
    document.getElementById(idBtn).style.background = nome === aba ? cor : "#6c757d";
  });
  if (aba === "bebidas") renderizarBebidasAdmin();
  if (aba === "precos") renderizarPrecosAdmin();
  if (aba === "relatorio") { carregarRelatorioVendas(); prepararBackupPedidos(); }
}

// ==========================================================================
// BACKUP DOS PEDIDOS EM PLANILHA (CSV que abre no Excel / Google Planilhas)
// ==========================================================================
function prepararBackupPedidos() {
  const de = document.getElementById("backup-de");
  const ate = document.getElementById("backup-ate");
  const hoje = new Date();
  if (de && !de.value) de.value = dataLocalISO(new Date(hoje.getFullYear(), hoje.getMonth(), 1));
  if (ate && !ate.value) ate.value = dataLocalISO(hoje);
}

// Célula segura: aspas duplicadas, sem quebra de linha e sem fórmula escondida (=, +, -, @)
function celulaCsv(valor) {
  let t = valor === null || valor === undefined ? "" : String(valor);
  t = t.replace(/[\r\n]+/g, " ").trim();
  if (/^[=+\-@\t]/.test(t) && !/^-?\d+([.,]\d+)?$/.test(t)) t = "'" + t;
  return '"' + t.replace(/"/g, '""') + '"';
}

function numeroCsv(v) {
  if (v === null || v === undefined || v === "" || isNaN(Number(v))) return '""';
  return '"' + Number(v).toFixed(2).replace(".", ",") + '"';
}

function csvDosPedidos(lista) {
  const cab = ["Data", "Nº do pedido", "Hora", "Cliente", "Tipo", "Endereço", "Horário desejado", "Pagamento", "Troco para (R$)", "Itens", "Detalhes dos itens", "Subtotal (R$)", "Taxa de entrega (R$)", "Total (R$)", "Impresso"];
  const linhas = [cab.map(celulaCsv).join(";")];
  lista.sort((a, b) => (Number(a.id) || 0) - (Number(b.id) || 0));
  lista.forEach((p) => {
    const itens = itensDoPedido(p).map((i) => i.nome).join(" + ");
    const detalhes = (p.itensDetalhados || (p.itens ? [p.itens] : [])).join(" || ");
    const partes = String(p.data || "").split("-");
    const dataBr = partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : (p.data || "");
    linhas.push([
      celulaCsv(dataBr), celulaCsv(p.numeroPedido), celulaCsv(p.dataHora), celulaCsv(p.nome), celulaCsv(p.tipo),
      celulaCsv(p.enderecoCompleto), celulaCsv(p.horarioDesejado), celulaCsv(p.pagamento), numeroCsv(p.trocoPara),
      celulaCsv(itens), celulaCsv(detalhes), numeroCsv(p.subtotal), numeroCsv(p.taxaEntrega), numeroCsv(p.total),
      celulaCsv(p.impresso === true ? "Sim" : "Não")
    ].join(";"));
  });
  // BOM para o Excel entender os acentos; separador ; para o Excel em português
  return "\ufeff" + linhas.join("\r\n") + "\r\n";
}

function baixarArquivoTexto(nome, texto) {
  const blob = new Blob([texto], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nome;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 1500);
}

function exportarPedidosPlanilha(modo) {
  const aviso = document.getElementById("backup-aviso");
  const msg = (t, cor) => { if (aviso) { aviso.style.color = cor || "#555"; aviso.innerText = t; } };
  let ref;
  let sufixo;
  if (modo === "tudo") {
    ref = database.ref("pedidos").orderByChild("id");
    sufixo = "todos";
  } else {
    const de = (document.getElementById("backup-de").value || "").trim();
    const ate = (document.getElementById("backup-ate").value || "").trim();
    if (!de || !ate) { msg("Escolha as duas datas (De e até).", "#dc3545"); return; }
    if (de > ate) { msg("A data inicial não pode ser depois da final.", "#dc3545"); return; }
    const [a1, m1, d1] = de.split("-").map(Number);
    const [a2, m2, d2] = ate.split("-").map(Number);
    const inicio = new Date(a1, m1 - 1, d1, 0, 0, 0, 0).getTime();
    const fim = new Date(a2, m2 - 1, d2 + 1, 0, 0, 0, 0).getTime() - 1;
    ref = database.ref("pedidos").orderByChild("id").startAt(inicio).endAt(fim);
    sufixo = de === ate ? de : `${de}_a_${ate}`;
  }
  msg("Buscando os pedidos...");
  ref.once("value").then((snap) => {
    const lista = [];
    snap.forEach((filho) => { lista.push(filho.val()); });
    if (!lista.length) { msg("Nenhum pedido encontrado neste período.", "#dc3545"); return; }
    baixarArquivoTexto(`pedidos-castello-${sufixo}.csv`, csvDosPedidos(lista));
    msg(`✅ ${lista.length} pedido${lista.length > 1 ? "s" : ""} baixado${lista.length > 1 ? "s" : ""}. Procure o arquivo na pasta Downloads.`, "#198754");
  }).catch((erro) => msg("Não foi possível baixar: " + erro.message, "#dc3545"));
}

// ==========================================================================
// RELATÓRIO POR DIA + IMPRESSÃO DE COMANDAS
// ==========================================================================
let refRelatorioAtual = null;

function mudarDiaRelatorio(delta) {
  const input = document.getElementById("relatorio-data");
  const [a, m, d] = (input.value || dataLocalISO(new Date())).split("-").map(Number);
  input.value = dataLocalISO(new Date(a, m - 1, d + delta));
  carregarRelatorioVendas();
}

function irParaHojeRelatorio() {
  document.getElementById("relatorio-data").value = dataLocalISO(new Date());
  carregarRelatorioVendas();
}

const DIAS_SEMANA_BR = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

function dataBRdoISO(iso) {
  const [a, m, d] = String(iso).split("-");
  return `${d}/${m}/${a}`;
}

function diaSemanaDoISO(iso) {
  const [a, m, d] = String(iso).split("-").map(Number);
  return DIAS_SEMANA_BR[new Date(a, m - 1, d).getDay()];
}

function rotuloDoItem(nome) {
  return /^Marmitinha Fit/i.test(String(nome)) ? "Marmitinha Fit" : String(nome);
}

function precoBasePorNome(nome) {
  const n = String(nome);
  const marmita = MARMITAS_TIPOS.find((m) => n === m.nome || n.startsWith(m.nome + " ("));
  if (marmita) return marmita.precoPadrao;
  if (/^Marmitinha Fit/i.test(n)) return 17.5;
  if (/^Combo de (Panquecas|Charuto)/i.test(n)) return 30;
  if (/^Kit Feijoada M[eé]dio/i.test(n)) return 89;
  if (/^Kit Feijoada Grande/i.test(n)) return 99;
  const feijoada = PRECOS_FEIJOADA.find((f) => n === nomeFeijoada(f));
  if (feijoada) return feijoada.precoPadrao;
  const bebida = achaBebidaPorNome(n);
  return bebida ? bebida.preco : null;
}

function itensDoPedido(p) {
  if (Array.isArray(p.itensResumo) && p.itensResumo.length) {
    return p.itensResumo.map((i) => ({ nome: String(i.nome), preco: Number(i.preco) || 0 }));
  }
  const textos = p.itensDetalhados || (p.itens ? [p.itens] : []);
  return textos.map((t) => {
    const nome = String(t).split(" | ")[0];
    return { nome, preco: precoBasePorNome(nome) };
  });
}

const NOMES_PAGAMENTO_RELATORIO = {
  "Pix": "Pix",
  "Dinheiro": "Dinheiro",
  "Cartao de Debito": "Cartão de débito",
  "Cartao de Credito": "Cartão de crédito",
  "Marcar na Conta": "Na conta (caderneta)"
};
const ORDEM_PAGAMENTOS = ["Pix", "Dinheiro", "Cartão de débito", "Cartão de crédito", "Na conta (caderneta)"];

function nomePagamentoRelatorio(texto) {
  const base = String(texto || "").split(" (")[0].trim() || "Não informado";
  return NOMES_PAGAMENTO_RELATORIO[base] || base;
}

function somarNoGrupo(grupo, chave, valor) {
  grupo[chave] = grupo[chave] || { qtd: 0, total: 0 };
  grupo[chave].qtd += 1;
  grupo[chave].total += valor;
}

function resumirDia(pedidos) {
  const r = { qtd: pedidos.length, total: 0, taxas: 0, pagamentos: {}, tipos: {}, itens: {}, totalItens: 0 };
  pedidos.forEach((p) => {
    const total = Number(p.total) || 0;
    r.total += total;
    r.taxas += Number(p.taxaEntrega) || 0;
    somarNoGrupo(r.pagamentos, nomePagamentoRelatorio(p.pagamento), total);
    somarNoGrupo(r.tipos, /retir/i.test(String(p.tipo || "")) ? "Retirada" : "Entrega", total);
    itensDoPedido(p).forEach((it) => {
      const nome = rotuloDoItem(it.nome);
      const chave = `${nome}|${it.preco === null ? "" : it.preco}`;
      if (!r.itens[chave]) r.itens[chave] = { nome, preco: it.preco, qtd: 0 };
      r.itens[chave].qtd += 1;
      r.totalItens += 1;
    });
  });
  r.ticket = r.qtd ? r.total / r.qtd : 0;

  const ordemMarmita = (nome) => {
    const i = MARMITAS_TIPOS.findIndex((m) => nome === m.nome || nome.startsWith(m.nome + " ("));
    return i === -1 ? 99 : i;
  };
  r.listaItens = Object.values(r.itens).sort((a, b) =>
    ordemMarmita(a.nome) - ordemMarmita(b.nome) || b.qtd - a.qtd || a.nome.localeCompare(b.nome, "pt-BR"));
  return r;
}

function linhasPagamentoRelatorio(r) {
  const nomes = ORDEM_PAGAMENTOS.filter((n) => r.pagamentos[n])
    .concat(Object.keys(r.pagamentos).filter((n) => !ORDEM_PAGAMENTOS.includes(n)));
  const linhas = [];
  nomes.forEach((n) => linhas.push({ nome: n, qtd: r.pagamentos[n].qtd, total: r.pagamentos[n].total }));
  const deb = r.pagamentos["Cartão de débito"], cred = r.pagamentos["Cartão de crédito"];
  if (deb && cred) {
    const i = linhas.findIndex((l) => l.nome === "Cartão de crédito");
    linhas.splice(i + 1, 0, { nome: "CARTÕES (total)", qtd: deb.qtd + cred.qtd, total: deb.total + cred.total, forte: true });
  }
  return linhas;
}

function htmlRelatorioDia(r, iso) {
  const linha = (a, b, forte) => `<div style="display:flex; justify-content:space-between; gap:6px;${forte ? " font-weight:bold;" : ""}"><span>${esc(a)}</span><span>${esc(b)}</span></div>`;
  const sep = `<hr style="border: 0; border-top: 1px dashed #000; margin: 6px 0;">`;
  const titulo = (t) => `<p style="margin-top: 6px;"><strong>${esc(t)}</strong></p>`;
  const reais = formatarReais;

  let h = `
    <div style="font-family: monospace; font-size: 10pt; width: 100%; padding: 2px;">
      <h2 style="text-align:center; font-size: 14pt; margin-bottom: 2px;">ROTISSERIA CASTELLO</h2>
      <p style="text-align:center; font-size: 12pt;"><strong>RELATÓRIO DO DIA</strong></p>
      <p style="text-align:center;">${esc(diaSemanaDoISO(iso))}, ${dataBRdoISO(iso)}</p>
      <p style="text-align:center;">Impresso em ${horaAgora()}</p>
      ${sep}
      ${linha("Vendas (pedidos)", r.qtd, true)}
      ${linha("Total vendido", reais(r.total), true)}
      ${linha("Ticket médio", reais(r.ticket), true)}
      ${r.taxas > 0 ? linha("Taxas de entrega (inclusas)", reais(r.taxas)) : ""}
      ${sep}
      ${titulo("FORMAS DE PAGAMENTO")}
      ${linhasPagamentoRelatorio(r).map((l) => linha(`${l.nome} (${l.qtd})`, reais(l.total), l.forte)).join("")}
      ${sep}
      ${titulo("ENTREGA x RETIRADA")}
      ${["Entrega", "Retirada"].filter((n) => r.tipos[n]).map((n) => linha(`${n} (${r.tipos[n].qtd})`, reais(r.tipos[n].total))).join("")}
      ${sep}
      ${titulo("O QUE SAIU")}
      ${r.listaItens.map((it) => linha(`${it.qtd} x ${it.nome}`, it.preco === null ? "" : reais(it.preco))).join("")}
      <p style="margin-top: 4px;"><strong>Total de itens: ${r.totalItens}</strong></p>
      ${sep}
      <p style="margin-top: 8px;"><strong>ANOTAÇÕES:</strong></p>
      ${LINHAS_ANOTACAO}
    </div>
  `;
  return h;
}

function htmlResumoTela(r) {
  if (!r.qtd) return "";
  const caixa = (titulo, conteudo) => `<div style="background:#fff; border:1px solid #ddd; border-radius:8px; padding:10px;"><strong>${titulo}</strong>${conteudo}</div>`;
  const linha = (a, b, forte) => `<div style="display:flex; justify-content:space-between; gap:8px; border-bottom:1px solid #f1f1f1; padding:3px 0;${forte ? " font-weight:bold;" : ""}"><span>${esc(a)}</span><span>${esc(b)}</span></div>`;
  const pagamentos = linhasPagamentoRelatorio(r).map((l) => linha(`${l.nome} (${l.qtd})`, formatarReais(l.total), l.forte)).join("");
  const itens = r.listaItens.map((it) => linha(`${it.qtd} x ${it.nome}`, it.preco === null ? "" : formatarReais(it.preco))).join("");
  return `<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:10px; margin-bottom:15px; font-size:0.9rem;">
    ${caixa("💳 Formas de pagamento", pagamentos)}
    ${caixa(`🍱 O que saiu (${r.totalItens} itens)`, itens)}
  </div>`;
}

function imprimirRelatorioDia() {
  const campoData = document.getElementById("relatorio-data");
  const iso = (campoData && campoData.value) || dataLocalISO(new Date());
  const pedidos = Object.values(todosPedidosCache || {});
  if (!pedidos.length) {
    alert("Não há pedidos neste dia para imprimir.");
    return;
  }
  const area = document.getElementById("area-impressao-comanda");
  if (!area) {
    alert("Área de impressão não encontrada no index.html.");
    return;
  }
  area.innerHTML = htmlRelatorioDia(resumirDia(pedidos), iso);
  window.print();
}

function carregarRelatorioVendas() {
  const input = document.getElementById("relatorio-data");
  if (!input.value) input.value = dataLocalISO(new Date());

  const [a, m, d] = input.value.split("-").map(Number);
  const inicioDia = new Date(a, m - 1, d, 0, 0, 0, 0).getTime();
  const fimDia = new Date(a, m - 1, d + 1, 0, 0, 0, 0).getTime() - 1;
  const ehHoje = input.value === dataLocalISO(new Date());

  if (refRelatorioAtual) refRelatorioAtual.off();

  refRelatorioAtual = database.ref("pedidos").orderByChild("id").startAt(inicioDia).endAt(fimDia);

  refRelatorioAtual.on("value", (snapshot) => {
    const containerLista = document.getElementById("lista-historico-pedidos");
    const lista = [];
    todosPedidosCache = {};

    snapshot.forEach((filho) => {
      todosPedidosCache[filho.key] = filho.val();
      lista.push({ key: filho.key, p: filho.val() });
    });
    lista.reverse();

    let totalFaturado = 0;
    containerLista.innerHTML = "";

    if (lista.length === 0) {
      containerLista.innerHTML = `<p style="text-align: center; color: #888; padding: 20px 0;">${ehHoje ? "Nenhum pedido registrado hoje até o momento." : "Nenhum pedido registrado neste dia."}</p>`;
    }

    lista.forEach(({ key, p }) => {
      totalFaturado += Number(p.total) || 0;

      const jaImpresso = p.impresso === true;
      const btnStatusImprimir = jaImpresso
        ? `<span style="display:inline-block; background:#6c757d; color:#fff; padding:6px 12px; border-radius:4px; font-weight:bold; margin-right:6px;">✅ IMPRESSO${p.impressoEm ? " às " + esc(p.impressoEm) : ""}</span><button onclick="reimprimirComandaPedido('${key}')" style="background:#fd7e14; color:#fff; border:none; padding:6px 12px; border-radius:4px; font-weight:bold; cursor:pointer;">🔁 Reimprimir</button>`
        : `<button onclick="imprimirComandaPedido('${key}')" style="background:#28a745; color:#fff; border:none; padding:6px 12px; border-radius:4px; font-weight:bold; cursor:pointer;">🖨️ Imprimir Pedido</button>`;

      const itensStr = p.itensDetalhados
        ? p.itensDetalhados.map(esc).join("<br>• ")
        : esc(p.itens);

      containerLista.innerHTML += `
        <div style="background: ${jaImpresso ? '#f1f1f1' : '#ffffff'}; border: 1px solid #ddd; border-left: 5px solid ${jaImpresso ? '#6c757d' : '#28a745'}; padding: 12px; border-radius: 6px; margin-bottom: 10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px;">
            <strong style="color: #333; font-size: 1rem;">${p.numeroPedido ? `<span style="background:#212529; color:#fff; border-radius:4px; padding:1px 7px; margin-right:6px;">Nº ${esc(p.numeroPedido)}</span>` : ""}⏰ ${esc(p.dataHora)} - ${esc(p.nome)}</strong>
            <span style="background:#28a745; color:white; padding: 3px 8px; border-radius:4px; font-weight:bold;">${formatarReais(p.total)}</span>
          </div>
          <small style="display:block; color:#444; font-size: 0.85rem; margin-bottom: 4px;">• ${itensStr}</small>
          <small style="display:block; color:#666; margin-bottom: 8px;">🛵 ${esc(p.tipo)}${textoTaxaPedido(p)} | 💳 ${esc(p.pagamento)} | 🕒 ${p.horarioDesejado === "Livre" ? "Horário: <strong>LIVRE</strong>" : "Horário: <strong>" + esc(p.horarioDesejado) + "</strong>"}</small>
          ${p.enderecoCompleto ? `<small style="display:block; color:#666; margin-bottom: 8px;">📍 ${esc(p.enderecoCompleto)}</small>` : ''}
          ${p.reimpressoes ? `<small style="display:block; color:#b45309; margin-bottom: 6px;">🔁 Reimpresso ${esc(p.reimpressoes)}x${p.ultimaReimpressaoEm ? " (última às " + esc(p.ultimaReimpressaoEm) + ")" : ""}</small>` : ''}
          <div style="text-align: right; margin-top: 5px;">
            ${btnStatusImprimir}
          </div>
        </div>
      `;
    });

    const qtdPedidos = lista.length;
    const ticketMedio = qtdPedidos > 0 ? (totalFaturado / qtdPedidos) : 0;

    document.getElementById("dash-faturamento").innerText = formatarReais(totalFaturado);
    document.getElementById("dash-total-pedidos").innerText = qtdPedidos;
    document.getElementById("dash-ticket-medio").innerText = formatarReais(ticketMedio);

    const caixaResumo = document.getElementById("rel-resumo-dia");
    if (caixaResumo) caixaResumo.innerHTML = htmlResumoTela(resumirDia(lista.map((x) => x.p)));
  });
}

function blocoPagamentoHtml(p) {
  const forma = String(p.pagamento || "");
  const total = Math.round((Number(p.total) || 0) * 100) / 100;

  if (!/^dinheiro/i.test(forma)) {
    return `<p>PAGAMENTO: ${esc(p.pagamento)}</p>
      <p style="font-size: 12pt;"><strong>TOTAL: ${formatarReais(p.total)}</strong></p>`;
  }

  const num = (v) => v.toFixed(2).replace(".", ",");
  const linha = (a, b, forte) => `<div style="display:flex; justify-content:space-between;${forte ? " font-size: 12pt; font-weight: bold;" : ""}"><span>${a}</span><span>${b}</span></div>`;
  const textoTroco = (forma.match(/\((.*)\)/) || [])[1] || "";
  const trocoPara = (p.trocoPara !== undefined && p.trocoPara !== null) ? Number(p.trocoPara) : lerValorEmReais(textoTroco);

  let h = linha("Total", num(total));
  if (trocoPara !== null && trocoPara > total) {
    h += linha("LEVAR TROCO DE:", num(Math.round((trocoPara - total) * 100) / 100));
    h += linha("Total a Receber", num(trocoPara), true);
  } else {
    h += linha("Total a Receber", num(total), true);
    if (textoTroco && trocoPara !== total) h += `<p>OBS. TROCO: ${esc(textoTroco)} (conferir)</p>`;
  }
  h += `<p style="font-size: 14pt; font-weight: bold; margin-top: 4px;">PAGAMENTO EM DINHEIRO</p>`;
  return h;
}

function blocoTaxaHtml(p) {
  if (!/entrega/i.test(String(p.tipo || "")) || (p.subtotal === undefined && !p.taxaAConfirmar)) return "";
  const num = (v) => (Number(v) || 0).toFixed(2).replace(".", ",");
  const linha = (a, b) => `<div style="display:flex; justify-content:space-between;"><span>${a}</span><span>${b}</span></div>`;
  let h = linha("Subtotal", num(p.subtotal));
  if (p.taxaAConfirmar) {
    h += `<p style="font-size: 12pt;"><strong>TAXA DE ENTREGA A CONFIRMAR</strong></p>`;
  } else {
    const km = (p.distanciaKm !== undefined && p.distanciaKm !== null) ? ` (${String(p.distanciaKm).replace(".", ",")} km)` : "";
    h += linha(`Taxa de entrega${km}`, Number(p.taxaEntrega) > 0 ? num(p.taxaEntrega) : "Grátis");
  }
  return h;
}

function textoTaxaPedido(p) {
  if (p.taxaAConfirmar) return " (taxa a confirmar)";
  if (p.distanciaKm !== undefined && p.distanciaKm !== null) {
    return ` (${String(p.distanciaKm).replace(".", ",")} km${Number(p.taxaEntrega) > 0 ? " · taxa R$ " + Number(p.taxaEntrega).toFixed(2).replace(".", ",") : " · sem taxa"})`;
  }
  return "";
}

const LINHAS_ANOTACAO = Array.from({ length: 4 }, () =>
  `<div style="height: 8mm; border-bottom: 1px dotted #000;"></div>`).join("");

function linhasDoItem(texto) {
  const partes = String(texto ?? "").split(" | ");
  const nome = partes[0];
  const dividir = (t) => String(t).split(/,\s*(?![^()]*\))/).map((s) => s.trim()).filter(Boolean);

  const carnes = [], acomp = [], extras = [], semRotulo = [];
  partes.slice(1).forEach((seg) => {
    if (seg.startsWith("Carnes: ")) carnes.push(...dividir(seg.slice(8)));
    else if (seg.startsWith("Acomp: ")) acomp.push(...dividir(seg.slice(7)));
    else if (seg.startsWith("Salada: ")) extras.push(seg);
    else if (seg.startsWith("Adicionais: ")) dividir(seg.slice(12)).forEach((a) => extras.push("+ " + a));
    else if (seg.startsWith("Obs: ")) extras.push("OBS: " + seg.slice(5));
    else semRotulo.push(seg);
  });

  const [feijao, base, ...outros] = semRotulo;
  const linhas = [base, feijao, ...carnes, ...acomp, ...extras, ...outros].filter(Boolean);
  return { nome, linhas };
}

function montarComandaHtml(p, segundaVia) {
  const linha = `<hr style="border: 0; border-top: 1px dashed #000; margin: 6px 0;">`;

  let html = `
    <div style="font-family: monospace; font-size: 10pt; width: 100%; padding: 2px;">
      <h2 style="text-align:center; font-size: 14pt; margin-bottom: 2px;">ROTISSERIA CASTELLO</h2>
      ${p.numeroPedido ? `<p style="text-align:center; font-size: 18pt;"><strong>PEDIDO Nº ${esc(p.numeroPedido)}</strong></p>` : ""}
      ${segundaVia ? `<p style="text-align:center; font-size: 12pt;"><strong>*** 2ª VIA - REIMPRESSÃO ***</strong></p>` : ""}
      ${linha}
      <p style="font-size: 12pt;"><strong>HORÁRIO: ${p.horarioDesejado === "Livre" ? "LIVRE (retirada rápida)" : esc(p.horarioDesejado)}</strong></p>
      <p>PEDIDO EM: ${esc(p.dataHora)}</p>
      <p>CLIENTE: ${esc(p.nome)}</p>
      <p>TIPO: ${esc(p.tipo)}</p>
      ${p.enderecoCompleto ? `<p>END: ${esc(p.enderecoCompleto)}</p>` : ''}
      ${linha}
      <p><strong>ITENS:</strong></p>
  `;

  const itens = p.itensDetalhados || [p.itens];
  // preço de cada item ao lado do nome (ajuda quem monta a conferir o tamanho da marmita)
  const precosItens = itensDoPedido(p).map((x) => x.preco);
  itens.forEach((it, i) => {
    const { nome, linhas } = linhasDoItem(it);
    if (i > 0) html += linha;
    const preco = precosItens.length === itens.length ? precosItens[i] : null;
    html += `<div style="display:flex; justify-content:space-between; gap:6px; margin-top: 6px;"><span><strong>- ${esc(nome)}</strong></span>${preco > 0 ? `<span><strong>${formatarReais(preco)}</strong></span>` : ""}</div>`;
    linhas.forEach((l) => {
      html += `<p style="margin-left: 10px; font-size: 11pt;">${esc(l)}</p>`;
    });
  });

  html += `
      ${linha}
      ${blocoTaxaHtml(p)}
      ${blocoPagamentoHtml(p)}
      ${linha}
      <p style="margin-top: 8px;"><strong>ANOTAÇÕES:</strong></p>
      ${LINHAS_ANOTACAO}
    </div>
  `;
  return html;
}

function horaAgora() {
  return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function imprimirComandaPedido(key) {
  const p = todosPedidosCache[key] || pedidosAlerta[key];
  if (!p) return;

  const areaImp = document.getElementById("area-impressao-comanda");
  if (!areaImp) {
    alert("Área de impressão não encontrada no index.html.");
    return;
  }

  areaImp.innerHTML = montarComandaHtml(p, false);
  const hora = horaAgora();

  database.ref(`pedidos/${key}/impresso`).transaction(
    (atual) => (atual === true ? undefined : true),
    (erro, confirmado) => {
      if (erro) {
        console.error("Erro ao travar impressão:", erro);
        window.print();
        return;
      }

      if (!confirmado) {
        database.ref(`pedidos/${key}/impressoEm`).once("value").then((s) => {
          mostrarAvisoImpresso(key, p, s.val());
          alert(`Este pedido já foi impresso${s.val() ? " às " + s.val() : ""}. Para evitar duplicidade, não foi impresso de novo. Se precisar de outra via, use o botão "Reimprimir" no relatório.`);
        });
        return;
      }

      database.ref(`pedidos/${key}`).update({ impressoEm: hora });
      mostrarAvisoImpresso(key, p, hora);
      window.print();
    }
  );
}

function reimprimirComandaPedido(key) {
  const p = todosPedidosCache[key] || pedidosAlerta[key];
  if (!p) return;

  const areaImp = document.getElementById("area-impressao-comanda");
  if (!areaImp) {
    alert("Área de impressão não encontrada no index.html.");
    return;
  }

  const qtd = Number(p.reimpressoes) || 0;
  const aviso = `O pedido${p.numeroPedido ? " Nº " + p.numeroPedido : ""} de ${p.nome} já foi impresso${p.impressoEm ? " às " + p.impressoEm : ""}${qtd ? " (e reimpresso " + qtd + "x)" : ""}.\n\nImprimir uma 2ª via mesmo assim?`;
  if (!confirm(aviso)) return;

  areaImp.innerHTML = montarComandaHtml(p, true);
  const hora = horaAgora();

  database.ref(`pedidos/${key}/reimpressoes`).transaction(
    (n) => (Number(n) || 0) + 1,
    (erro) => {
      if (erro) {
        console.error("Erro ao registrar reimpressão:", erro);
      } else {
        database.ref(`pedidos/${key}`).update({ impresso: true, ultimaReimpressaoEm: hora });
        mostrarAvisoImpresso(key, p, p.impressoEm, hora);
      }
      window.print();
    }
  );
}

// ==========================================================================
// ALERTA SONORO DE NOVOS PEDIDOS
// ==========================================================================
let audioCtx = null;
let alertaAtivo = false;
let pedidosAlerta = {};
let avisosImpressos = {};
const timersAvisos = {};
let intervaloApito = null;

function prepararAudio() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch (e) {
    console.error("Áudio indisponível:", e);
  }
}

const VOLUME_APITO = 1.0;

function tocarApito() {
  if (!audioCtx) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const t0 = audioCtx.currentTime;
  [[880, 0], [1175, 0.3], [880, 0.6]].forEach(([freq, atraso]) => {
    const osc = audioCtx.createOscillator();
    const ganho = audioCtx.createGain();
    osc.type = "square";
    osc.frequency.value = freq;
    ganho.gain.setValueAtTime(0.0001, t0 + atraso);
    ganho.gain.exponentialRampToValueAtTime(VOLUME_APITO, t0 + atraso + 0.03);
    ganho.gain.exponentialRampToValueAtTime(0.0001, t0 + atraso + 0.25);
    osc.connect(ganho);
    ganho.connect(audioCtx.destination);
    osc.start(t0 + atraso);
    osc.stop(t0 + atraso + 0.27);
  });
}

function ativarAlertaPedidos() {
  if (alertaAtivo) return;
  alertaAtivo = true;

  const chip = document.createElement("div");
  chip.id = "chip-alerta-pedidos";
  chip.style.cssText = "position:fixed; bottom:10px; left:10px; z-index:9999998; background:#198754; color:#fff; padding:6px 10px; border-radius:20px; font-size:0.75rem; font-weight:bold; box-shadow:0 2px 8px rgba(0,0,0,0.3);";
  chip.innerHTML = `🔔 Alerta de pedidos ativo <button type="button" onclick="prepararAudio(); tocarApito();" style="margin-left:6px; background:#fff; color:#198754; border:none; border-radius:10px; padding:2px 8px; font-weight:bold; cursor:pointer;">Testar som</button>`;
  document.body.appendChild(chip);

  database.ref("pedidos").orderByKey().limitToLast(1).once("value").then((snap) => {
    let ultimaChave = null;
    snap.forEach((filho) => { ultimaChave = filho.key; });

    let consulta = database.ref("pedidos").orderByKey();
    if (ultimaChave) consulta = consulta.startAt(ultimaChave);

    consulta.on("child_added", (s) => {
      if (s.key === ultimaChave) return;
      novoPedidoAlerta(s.key, s.val());
    });

    consulta.on("child_changed", (s) => {
      if (s.val() && s.val().impresso === true) {
        mostrarAvisoImpresso(s.key, s.val(), s.val().impressoEm, s.val().reimpressoes ? s.val().ultimaReimpressaoEm : null);
      }
    });
  }).catch((erro) => {
    console.error("Erro ao ativar alerta de pedidos:", erro);
    alertaAtivo = false;
    chip.remove();
  });
}

function novoPedidoAlerta(key, p) {
  if (!p || p.impresso === true) return;
  pedidosAlerta[key] = p;
  renderizarAlertas();
  tocarApito();
  atualizarRepeticaoApito();
}

function removerAlerta(key) {
  if (!pedidosAlerta[key]) return;
  delete pedidosAlerta[key];
  renderizarAlertas();
  atualizarRepeticaoApito();
}

function atualizarRepeticaoApito() {
  const pendentes = Object.keys(pedidosAlerta).length;
  if (pendentes > 0 && !intervaloApito) {
    intervaloApito = setInterval(tocarApito, 6000);
  } else if (pendentes === 0 && intervaloApito) {
    clearInterval(intervaloApito);
    intervaloApito = null;
  }
}

function imprimirPedidoDoAlerta(key) {
  imprimirComandaPedido(key);
}

function mostrarAvisoImpresso(key, p, hora, horaReimpressao) {
  delete pedidosAlerta[key];
  const anterior = avisosImpressos[key];
  avisosImpressos[key] = {
    nome: p.nome,
    numeroPedido: p.numeroPedido,
    total: p.total,
    hora: hora || (anterior && anterior.hora) || null,
    reimpresso: horaReimpressao || (anterior && anterior.reimpresso) || null
  };
  clearTimeout(timersAvisos[key]);
  timersAvisos[key] = setTimeout(() => dispensarAvisoImpresso(key), 60000);
  renderizarAlertas();
  atualizarRepeticaoApito();
}

function dispensarAvisoImpresso(key) {
  clearTimeout(timersAvisos[key]);
  delete avisosImpressos[key];
  renderizarAlertas();
}

function renderizarAlertas() {
  let container = document.getElementById("alerta-novos-pedidos");
  if (!container) {
    container = document.createElement("div");
    container.id = "alerta-novos-pedidos";
    container.style.cssText = "position:fixed; top:10px; left:10px; right:10px; max-width:420px; margin-left:auto; z-index:9999999; display:flex; flex-direction:column; gap:8px; max-height:90vh; overflow-y:auto;";
    document.body.appendChild(container);
  }

  const htmlPendentes = Object.keys(pedidosAlerta).map((key) => {
    const p = pedidosAlerta[key];
    const qtdItens = (p.itensDetalhados || []).length;
    return `
      <div style="background:#fff3cd; border:2px solid #fd7e14; border-radius:8px; padding:10px; box-shadow:0 4px 14px rgba(0,0,0,0.35); color:#333;">
        <strong style="display:block;">🔔 Novo pedido${p.numeroPedido ? " Nº " + esc(p.numeroPedido) : ""}! ${esc(p.nome)} - ${formatarReais(p.total)}</strong>
        <small style="display:block; margin:4px 0 8px;">
          ${esc(p.tipo)} | 🕒 ${p.horarioDesejado === "Livre" ? "horário <strong>LIVRE</strong>" : "para as <strong>" + esc(p.horarioDesejado) + "</strong>"}${qtdItens ? ` | ${qtdItens} item(ns)` : ""}
        </small>
        <div style="display:flex; gap:8px;">
          <button type="button" onclick="imprimirPedidoDoAlerta('${key}')" style="flex:2; background:#28a745; color:#fff; border:none; padding:10px; border-radius:6px; font-weight:bold; cursor:pointer;">🖨️ Imprimir</button>
          <button type="button" onclick="removerAlerta('${key}')" style="flex:1; background:#6c757d; color:#fff; border:none; padding:10px; border-radius:6px; cursor:pointer;">Dispensar</button>
        </div>
      </div>`;
  }).join("");

  const htmlImpressos = Object.keys(avisosImpressos).map((key) => {
    const a = avisosImpressos[key];
    return `
      <div style="background:#d1e7dd; border:2px solid #198754; border-radius:8px; padding:10px; box-shadow:0 4px 14px rgba(0,0,0,0.35); color:#0f5132;">
        <strong style="display:block;">${a.reimpresso ? "🔁 REIMPRESSO (2ª via)" : "✅ JÁ IMPRESSO"}${a.numeroPedido ? " Nº " + esc(a.numeroPedido) : ""}: ${esc(a.nome)} - ${formatarReais(a.total)}${a.reimpresso ? " (às " + esc(a.reimpresso) + ")" : (a.hora ? " (às " + esc(a.hora) + ")" : "")}</strong>
        <small style="display:block; margin:4px 0 8px;">${a.reimpresso ? "A 2ª via foi impressa. O pedido continua marcado como impresso." : "Não precisa imprimir de novo."}</small>
        <button type="button" onclick="dispensarAvisoImpresso('${key}')" style="width:100%; background:#198754; color:#fff; border:none; padding:8px; border-radius:6px; font-weight:bold; cursor:pointer;">OK</button>
      </div>`;
  }).join("");

  container.innerHTML = htmlPendentes + htmlImpressos;
}

// ==========================================================================
// ENTRADA NO PAINEL (login de verdade, feito pelo Firebase)
// O dono digita só o usuário (ex.: castello) e a senha. Por baixo, o Firebase usa
// o e-mail usuario@painel.local. Depois de entrar, o aparelho continua logado.
// ==========================================================================
const DOMINIO_USUARIO = "painel.local";
let painelMontado = false;
let painelEscutando = false;
let acabouDeLogar = false;

function emailDoUsuario(texto) {
  const t = String(texto || "").trim().toLowerCase();
  return t.indexOf("@") >= 0 ? t : t + "@" + DOMINIO_USUARIO;
}

function mensagemErroLogin(erro) {
  const codigo = (erro && erro.code) || "";
  if (/invalid-credential|wrong-password|user-not-found|invalid-email|invalid-login/.test(codigo)) return "Usuário ou senha incorretos.";
  if (/too-many-requests/.test(codigo)) return "Muitas tentativas. Espere alguns minutos e tente de novo.";
  if (/network/.test(codigo)) return "Sem internet. Confira a conexão e tente de novo.";
  if (/user-disabled/.test(codigo)) return "Este usuário está desativado no Firebase.";
  if (/operation-not-allowed/.test(codigo)) return "O login por e-mail e senha não está ativado no Firebase.";
  return "Não foi possível entrar: " + ((erro && erro.message) || "erro desconhecido");
}

function mostrarTelaPainel(id) {
  ["tela-login", "tela-abrir", "painel-app"].forEach((t) => {
    const el = document.getElementById(t);
    if (el) el.style.display = t === id ? "block" : "none";
  });
}

function avisoLogin(texto) {
  const el = document.getElementById("login-aviso");
  if (el) el.textContent = texto || "";
}

function entrarNoPainel(evento) {
  evento.preventDefault();
  const usuario = document.getElementById("login-usuario").value;
  const senha = document.getElementById("login-senha").value;
  if (!usuario.trim() || !senha) {
    avisoLogin("Escreva o usuário e a senha.");
    return;
  }
  const botao = document.getElementById("login-botao");
  botao.disabled = true;
  avisoLogin("Entrando...");
  prepararAudio(); // o toque no botão libera o som dos alertas
  acabouDeLogar = true;
  firebase.auth().signInWithEmailAndPassword(emailDoUsuario(usuario), senha)
    .then(() => { document.getElementById("login-senha").value = ""; })
    .catch((erro) => {
      acabouDeLogar = false;
      avisoLogin(mensagemErroLogin(erro));
    })
    .then(() => { botao.disabled = false; });
}

function abrirPainelLogado() {
  prepararAudio();
  mostrarTelaPainel("painel-app");
  iniciarPainel();
}

function iniciarPainel() {
  if (painelEscutando) return;
  painelEscutando = true;
  database.ref("cardapioDia").on("value", (snapshot) => {
    const dadosNuvem = snapshot.val();
    if (dadosNuvem) {
      cardapioDia = migrarIndicesCardapio(dadosNuvem);
    } else {
      cardapioDia = migrarIndicesCardapio({ ...CARDAPIO_DEFAULT });
      database.ref("cardapioDia").set(cardapioDia);
    }
    if (!painelMontado) {
      painelMontado = true;
      montarPainel();
    } else {
      // outro aparelho mexeu no cardápio: atualiza só o que não atrapalha o que está sendo digitado
      const digitandoPreco = document.activeElement && document.activeElement.classList && document.activeElement.classList.contains("preco-bebida-input");
      const digitandoItem = document.activeElement && document.activeElement.classList && document.activeElement.classList.contains("preco-item-input");
      if (!digitandoPreco) renderizarBebidasAdmin();
      if (!digitandoItem) renderizarPrecosAdmin();
      renderizarListaCatalogo();
    }
  }, (erro) => {
    painelEscutando = false;
    alert("Não consegui carregar o cardápio: " + erro.message);
  });
}

function sairDoPainel() {
  if (!confirm("Sair do painel neste aparelho? Para voltar será preciso digitar a senha de novo.")) return;
  firebase.auth().signOut().then(() => location.reload());
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("form-login").addEventListener("submit", entrarNoPainel);
  document.getElementById("btn-abrir-painel").addEventListener("click", abrirPainelLogado);
  document.querySelectorAll(".btn-sair-painel").forEach((b) => b.addEventListener("click", sairDoPainel));

  firebase.auth().onAuthStateChanged((usuario) => {
    if (!usuario) {
      acabouDeLogar = false;
      mostrarTelaPainel("tela-login");
      return;
    }
    if (acabouDeLogar) {
      acabouDeLogar = false;
      abrirPainelLogado();
    } else {
      // aparelho que já estava logado: um toque para abrir (o navegador só libera o som depois de um toque)
      mostrarTelaPainel("tela-abrir");
    }
  });
});