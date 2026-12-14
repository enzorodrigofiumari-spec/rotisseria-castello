// ==========================================================================
// APP DO CLIENTE (cardápio e pedidos). O painel do dono fica em painel.html.
// Precisa do dados.js carregado antes.
// ==========================================================================
let carrinho = [];
let marmitaEmSelecao = null;
let panquecaItemTemp = null;

document.addEventListener("DOMContentLoaded", () => {
  carregarDados();
  renderizarMarmitasCards();
  renderizarBebidas();
  atualizarInterface();
  configurarOpcaoPagamentoConta();
  configurarBuscaCep();
  carregarDadosClienteSalvos();
  setInterval(atualizarStatusLoja, 30000);

  ["cliente-cep", "cliente-rua", "cliente-numero", "cliente-bairro-nome"].forEach((id) => {
    const campo = document.getElementById(id);
    if (campo) campo.addEventListener("input", agendarCalculoTaxa);
  });
  agendarCalculoTaxa();
  
  const selectEntrega = document.getElementById("cliente-bairro");
  if (selectEntrega) {
    selectEntrega.addEventListener("change", alternarExibicaoEndereco);
    // o navegador pode lembrar "Retirada" ao recarregar a página: deixa a tela coerente
    if (selectEntrega.value === "Retirada") alternarExibicaoEndereco();
  }
});

// ESCUTA EM TEMPO REAL NO FIREBASE
function carregarDados() {
  database.ref("cardapioDia").on("value", (snapshot) => {
    const dadosNuvem = snapshot.val();
    if (dadosNuvem) {
      cardapioDia = migrarIndicesCardapio(dadosNuvem);
      atualizarInterface();
    } else {
      // ainda não há cardápio na nuvem: usa o padrão só na tela (quem grava é o painel do dono)
      cardapioDia = migrarIndicesCardapio({ ...CARDAPIO_DEFAULT });
      atualizarInterface();
    }
  });
}

function configurarBuscaCep() {
  const inputCep = document.getElementById("cliente-cep");
  if (inputCep) {
    inputCep.addEventListener("blur", buscarEnderecoPorCep);
    inputCep.addEventListener("input", (e) => {
      const valorLimpo = e.target.value.replace(/\D/g, "");
      if (valorLimpo.length === 8) {
        buscarEnderecoPorCep();
      }
    });
  }
}

function buscarEnderecoPorCep() {
  const inputCep = document.getElementById("cliente-cep");
  const inputRua = document.getElementById("cliente-rua");
  const inputBairro = document.getElementById("cliente-bairro-nome");
  const inputNumero = document.getElementById("cliente-numero");
  
  if (!inputCep || !inputRua) return;

  const cepLimpo = inputCep.value.replace(/\D/g, "");

  if (cepLimpo.length === 8) {
    inputRua.value = "Buscando rua...";
    if (inputBairro) inputBairro.value = "Buscando bairro...";

    fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
      .then(resposta => resposta.json())
      .then(dados => {
        if (!dados.erro) {
          inputRua.value = dados.logradouro || "";
          if (inputBairro) inputBairro.value = dados.bairro || "";
          if (inputNumero) inputNumero.focus();
          cidadeUfCep = { cidade: dados.localidade || "", uf: dados.uf || "" };
        } else {
          alert("CEP não encontrado. Digite os dados do endereço manualmente.");
          inputRua.value = "";
          if (inputBairro) inputBairro.value = "";
          cidadeUfCep = { cidade: "", uf: "" };
        }
        agendarCalculoTaxa();
      })
      .catch(() => {
        inputRua.value = "";
        if (inputBairro) inputBairro.value = "";
        agendarCalculoTaxa();
      });
  }
}

function lerDadosClienteSalvos() {
  try { return JSON.parse(localStorage.getItem("castello_dados_cliente") || "{}") || {}; } catch (e) { return {}; }
}

// forma = "Entrega" ou "Retirada"; pagamento = valor do campo de pagamento.
// Na retirada o endereço já salvo é mantido (só atualiza o nome, a forma e o pagamento).
function salvarDadosCliente(nome, cep, rua, numero, complemento, bairro, cidade, uf, forma, pagamento) {
  const antigo = lerDadosClienteSalvos();
  const semEndereco = !cep && !rua && !numero && !bairro;
  const dadosCliente = semEndereco
    ? { ...antigo, nome }
    : { nome, cep, rua, numero, complemento, bairro, cidade: cidade || "", uf: uf || "" };
  if (forma) dadosCliente.forma = forma;
  if (pagamento) dadosCliente.pagamento = pagamento;
  localStorage.setItem("castello_dados_cliente", JSON.stringify(dadosCliente));
}

function esquecerDadosCliente() {
  if (!confirm("Apagar os dados salvos neste aparelho (nome e endereço)?")) return;
  localStorage.removeItem("castello_dados_cliente");
  ["cliente-nome", "cliente-cep", "cliente-rua", "cliente-numero", "cliente-complemento", "cliente-bairro-nome"].forEach((id) => {
    const campo = document.getElementById(id);
    if (campo) campo.value = "";
  });
  cidadeUfCep = { cidade: "", uf: "" };
  const aviso = document.getElementById("aviso-dados-salvos");
  if (aviso) aviso.style.display = "none";
  alert("Dados apagados deste aparelho.");
}

function carregarDadosClienteSalvos() {
  const dadosSalvos = localStorage.getItem("castello_dados_cliente");
  if (dadosSalvos) {
    try {
      const cliente = JSON.parse(dadosSalvos);
      if (cliente.nome) document.getElementById("cliente-nome").value = cliente.nome;
      if (cliente.cep) document.getElementById("cliente-cep").value = cliente.cep;
      if (cliente.rua) document.getElementById("cliente-rua").value = cliente.rua;
      if (cliente.numero) document.getElementById("cliente-numero").value = cliente.numero;
      if (cliente.complemento) document.getElementById("cliente-complemento").value = cliente.complemento;
      if (cliente.bairro) document.getElementById("cliente-bairro-nome").value = cliente.bairro;
      cidadeUfCep = { cidade: cliente.cidade || "", uf: cliente.uf || "" };

      // forma de envio e forma de pagamento da última vez
      const selectEntrega = document.getElementById("cliente-bairro");
      if (selectEntrega && (cliente.forma === "Entrega" || cliente.forma === "Retirada")) {
        selectEntrega.value = cliente.forma;
        alternarExibicaoEndereco();
      }
      const selectPag = document.getElementById("cliente-pagamento");
      if (selectPag && cliente.pagamento && Array.from(selectPag.options).some((o) => o.value === cliente.pagamento)) {
        selectPag.value = cliente.pagamento;
        trocarPagamento();
      }

      // aviso discreto, com opção de apagar (útil em celular compartilhado)
      if (cliente.nome) {
        const campoNome = document.getElementById("cliente-nome");
        const pai = campoNome && campoNome.parentNode;
        if (pai && pai.appendChild) {
          const aviso = document.createElement("div");
          aviso.id = "aviso-dados-salvos";
          aviso.style.cssText = "font-size:0.8rem; color:#666; margin-top:4px;";
          aviso.innerHTML = `✔ Lembramos dos seus dados da última vez. <button type="button" onclick="esquecerDadosCliente()" style="background:none; border:none; color:#d9381e; text-decoration:underline; cursor:pointer; font-size:0.8rem; padding:0;">Não sou eu / apagar</button>`;
          pai.appendChild(aviso);
        }
      }
    } catch (e) {
      console.log("Erro ao carregar dados salvos:", e);
    }
  }
}

function configurarOpcaoPagamentoConta() {
  const selectPag = document.getElementById("cliente-pagamento");
  if (selectPag) {
    let jaExiste = Array.from(selectPag.options).some(opt => opt.value === "Marcar na Conta");
    if (!jaExiste) {
      const optConta = document.createElement("option");
      optConta.value = "Marcar na Conta";
      optConta.innerText = "Marcar na Conta (Caderneta)";
      selectPag.appendChild(optConta);
    }

    selectPag.onchange = function() {
      trocarPagamento();
    };
  }
}

function alternarExibicaoEndereco() {
  const selectEntrega = document.getElementById("cliente-bairro");
  const boxCampos = document.getElementById("box-campos-endereco");

  if (!selectEntrega || !boxCampos) return;

  const camposInput = boxCampos.querySelectorAll("input");

  const ehRetirada = selectEntrega.value === "Retirada";
  if (ehRetirada) {
    boxCampos.style.display = "none";
    camposInput.forEach(i => i.removeAttribute("required"));
  } else {
    boxCampos.style.display = "block";
    camposInput.forEach(i => {
      if (i.id !== "cliente-complemento") {
        i.setAttribute("required", "required");
      }
    });
  }

  // Horário: obrigatório nos dois casos. Entrega: mínimo 30 min. Retirada: mínimo 10 min.
  const campoHorario = document.getElementById("cliente-horario");
  const grupoHorario = document.getElementById("group-horario");
  if (grupoHorario) {
    const rotulo = grupoHorario.querySelector("label");
    const aviso = grupoHorario.querySelector("small");
    if (rotulo) rotulo.innerText = ehRetirada ? "Horário para Retirar *" : "Horário Desejado para Receber/Retirar *";
    if (aviso) aviso.innerText = ehRetirada
      ? "⚡ Retirada é mais rápida: o tempo mínimo de preparo é de 10 minutos!"
      : "⏱️ Atenção: Nosso tempo estimado de preparo e entrega é de 30 a 40 minutos!";
  }
  if (campoHorario) campoHorario.setAttribute("required", "required");
  atualizarTotais();
  agendarCalculoTaxa();
}

function atualizarInterface() {
  renderizarMarmitasCards();
  renderizarBebidas();
  const sugestaoTexto = cardapioDia.sugestaoChef || CARDAPIO_DEFAULT.sugestaoChef;
  document.getElementById("desc-sugestao").innerText = sugestaoTexto;
  document.getElementById("desc-especial").innerText = (cardapioDia.especialNome ? cardapioDia.especialNome + (cardapioDia.especialDia ? ": " + cardapioDia.especialDia : "") : CARDAPIO_DEFAULT.especialDia);
  
  const fotoSugestao = FOTOS_SUGESTOES[cardapioDia.sugestaoChef] || cardapioDia.sugestaoImg;
  if (cardapioDia.sugestaoFotoId) {
    mostrarFotoDoCatalogo("img-sugestao", cardapioDia.sugestaoFotoId, fotoSugestao);
  } else if (fotoSugestao) {
    document.getElementById("img-sugestao").src = fotoSugestao;
  }
  if (cardapioDia.especialFotoId) {
    mostrarFotoDoCatalogo("img-especial", cardapioDia.especialFotoId, cardapioDia.especialImg);
  } else if (cardapioDia.especialImg) {
    document.getElementById("img-especial").src = cardapioDia.especialImg;
  }

  const cardSugestao = document.getElementById("desc-sugestao")?.closest('.card');
  if (cardSugestao) {
    if (cardapioDia.sugestaoAtiva !== false) {
      cardSugestao.style.display = "block";
      const precoSugestao = precoDaSugestaoDoDia();
      const tagPrecoSugestao = cardSugestao.querySelector('.preco-tag');
      if (tagPrecoSugestao) tagPrecoSugestao.innerText = formatarReais(precoSugestao);
      const btnSugestao = cardSugestao.querySelector('.btn-add');
      if (btnSugestao) {
        btnSugestao.innerText = `+ Adicionar (${formatarReais(precoSugestao)})`;
        // Sem montar JavaScript dentro do HTML: o texto pode ter aspas (nome de prato cadastrado pelo dono)
        btnSugestao.removeAttribute("onclick");
        btnSugestao.onclick = function () {
          if (sugestaoTexto.toLowerCase().includes("panqueca")) {
            abrirModalPanqueca(sugestaoTexto, precoSugestao);
          } else {
            adicionarDireto(sugestaoTexto, precoSugestao);
          }
        };
      }
    } else {
      cardSugestao.style.display = "none";
    }
  }

  const cardEspecial = document.getElementById("desc-especial")?.closest('.card');
  if (cardEspecial) {
    if (cardapioDia.especialAtivo !== false) {
      cardEspecial.style.display = "block";
      const precoEspecial = precoDoEspecialDoDia();
      const tagPreco = cardEspecial.querySelector('.preco-tag');
      if (tagPreco) tagPreco.innerText = formatarReais(precoEspecial);
      const btnEspecial = cardEspecial.querySelector('.btn-add');
      if (btnEspecial) {
        btnEspecial.setAttribute("onclick", `adicionarDireto(document.getElementById('desc-especial').innerText, ${precoEspecial.toFixed(2)})`);
        btnEspecial.innerText = `+ Adicionar Especial (${formatarReais(precoEspecial)})`;
      }
    } else {
      cardEspecial.style.display = "none";
    }
  }

  let boxFit = document.getElementById("card-fit-destaque");
  if (cardapioDia.fitAtiva !== false) {
    if (!boxFit) {
      const parent = document.getElementById("desc-sugestao") ? document.getElementById("desc-sugestao").closest(".card") : null;
      if (parent) {
        boxFit = document.createElement("div");
        boxFit.id = "card-fit-destaque";
        boxFit.className = "card";
        boxFit.style.marginTop = "15px";
        boxFit.style.borderLeft = "5px solid #28a745";
        parent.parentNode.insertBefore(boxFit, parent.nextSibling);
      }
    }

    if (boxFit) {
      boxFit.style.display = "block";
      boxFit.innerHTML = `
        <img src="img/fit.png" onerror="this.style.display='none'" alt="Marmitinha Fit" class="foto-prato">
        <div class="card-body">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <div>
              <span class="badge" style="background:#28a745; color:white; padding:3px 8px; border-radius:4px; font-size:0.75rem;">🥗 OPÇÃO FIT DO DIA</span>
              <h3 style="margin-top:5px; color:#28a745;">Marmitinha Fit</h3>
              <p class="descricao-prato" style="margin-top:5px;">${cardapioDia.fitDesc || "Cardapio Fit Especial"}</p>
            </div>
            <p class="preco-tag" style="color:#28a745; font-size:1.1rem; font-weight:bold;">${formatarReais(precoDe("fit"))}</p>
          </div>
          <button onclick="adicionarDireto('Marmitinha Fit: ' + '${cardapioDia.fitDesc || "Marmita Fit do Dia"}', ${precoDe("fit")})" class="btn-add" style="background:#28a745; width:100%; margin-top:10px;">+ Pedir Marmitinha Fit (${formatarReais(precoDe("fit"))})</button>
        </div>
      `;
    }
  } else if (boxFit) {
    boxFit.style.display = "none";
  }

  let boxComboPanqueca = document.getElementById("card-combo-panqueca");
  if (cardapioDia.comboPanquecaAtivo !== false) {
    if (!boxComboPanqueca) {
      const refElement = document.getElementById("card-fit-destaque") || (document.getElementById("desc-sugestao") ? document.getElementById("desc-sugestao").closest(".card") : null);
      if (refElement) {
        boxComboPanqueca = document.createElement("div");
        boxComboPanqueca.id = "card-combo-panqueca";
        boxComboPanqueca.className = "card";
        boxComboPanqueca.style.marginTop = "15px";
        boxComboPanqueca.style.borderLeft = "5px solid #d9381e";
        refElement.parentNode.insertBefore(boxComboPanqueca, refElement.nextSibling);
      }
    }

    if (boxComboPanqueca) {
      boxComboPanqueca.style.display = "block";
      boxComboPanqueca.innerHTML = `
        <img src="img/combo-de-panqueca.png" onerror="this.style.display='none'" alt="Combo de Panquecas" class="foto-prato">
        <div class="card-body">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <div>
              <span class="badge" style="background:#d9381e; color:white; padding:3px 8px; border-radius:4px; font-size:0.75rem;">🥞 COMBO ESPECIAL</span>
              <h3 style="margin-top:5px; color:#d9381e;">Combo de Panquecas</h3>
              <p class="descricao-prato" style="margin-top:5px;">Combo com 4 panquecas</p>
            </div>
            <p class="preco-tag" style="color:#d9381e; font-size:1.1rem; font-weight:bold;">${formatarReais(precoDe("comboPanqueca"))}</p>
          </div>
          <button onclick="abrirModalPanqueca('Combo de Panquecas', ${precoDe("comboPanqueca")})" class="btn-add" style="background:#d9381e; width:100%; margin-top:10px;">+ Escolher Recheio e Pedir (${formatarReais(precoDe("comboPanqueca"))})</button>
        </div>
      `;
    }
  } else if (boxComboPanqueca) {
    boxComboPanqueca.style.display = "none";
  }

  // COMBO DE CHARUTO (R$ 30,00 - 4 unidades)
  let boxComboCharuto = document.getElementById("card-combo-charuto");
  if (cardapioDia.comboCharutoAtivo !== false) {
    if (!boxComboCharuto) {
      const refCharuto = document.getElementById("card-combo-panqueca") || document.getElementById("card-fit-destaque") || (document.getElementById("desc-sugestao") ? document.getElementById("desc-sugestao").closest(".card") : null);
      if (refCharuto) {
        boxComboCharuto = document.createElement("div");
        boxComboCharuto.id = "card-combo-charuto";
        boxComboCharuto.className = "card";
        boxComboCharuto.style.marginTop = "15px";
        boxComboCharuto.style.borderLeft = "5px solid #d9381e";
        refCharuto.parentNode.insertBefore(boxComboCharuto, refCharuto.nextSibling);
      }
    }

    if (boxComboCharuto) {
      boxComboCharuto.style.display = "block";
      boxComboCharuto.innerHTML = `
        <img src="img/combo-de-charuto.png" onerror="this.style.display='none'" alt="Combo de Charuto" class="foto-prato">
        <div class="card-body">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <div>
              <span class="badge" style="background:#d9381e; color:white; padding:3px 8px; border-radius:4px; font-size:0.75rem;">🥬 COMBO ESPECIAL</span>
              <h3 style="margin-top:5px; color:#d9381e;">Combo de Charuto</h3>
              <p class="descricao-prato" style="margin-top:5px;">Charuto na folha de repolho - 4 unidades</p>
            </div>
            <p class="preco-tag" style="color:#d9381e; font-size:1.1rem; font-weight:bold;">${formatarReais(precoDe("comboCharuto"))}</p>
          </div>
          <button onclick="adicionarDireto('Combo de Charuto (4 unidades)', ${precoDe("comboCharuto")})" class="btn-add" style="background:#d9381e; width:100%; margin-top:10px;">+ Adicionar ao Pedido (${formatarReais(precoDe("comboCharuto"))})</button>
        </div>
      `;
    }
  } else if (boxComboCharuto) {
    boxComboCharuto.style.display = "none";
  }

  // SEÇÃO INDEPENDENTE: KIT FEIJOADA (MÉDIO R$ 89,00 / GRANDE R$ 99,00)
  let boxKitFeijoada = document.getElementById("card-kit-feijoada");
  if (cardapioDia.kitFeijoadaAtivo === true) {
    if (!boxKitFeijoada) {
      const refKit = document.getElementById("card-combo-charuto") || document.getElementById("card-combo-panqueca") || document.getElementById("card-fit-destaque") || (document.getElementById("desc-sugestao") ? document.getElementById("desc-sugestao").closest(".card") : null);
      if (refKit) {
        boxKitFeijoada = document.createElement("div");
        boxKitFeijoada.id = "card-kit-feijoada";
        boxKitFeijoada.className = "card";
        boxKitFeijoada.style.marginTop = "15px";
        boxKitFeijoada.style.borderLeft = "5px solid #212529";
        refKit.parentNode.insertBefore(boxKitFeijoada, refKit.nextSibling);
      }
    }

    if (boxKitFeijoada) {
      boxKitFeijoada.style.display = "block";
      boxKitFeijoada.innerHTML = `
        <img src="img/kit-feijoada.png" onerror="this.style.display='none'" alt="Kit Feijoada" class="foto-prato">
        <div class="card-body">
          <div>
            <span class="badge" style="background:#212529; color:white; padding:3px 8px; border-radius:4px; font-size:0.75rem;">🍲 KIT FEIJOADA COMPLETO</span>
            <h3 style="margin-top:5px; color:#212529;">Kit Feijoada</h3>
            <p class="descricao-prato" style="margin-top:5px;">Arroz e feijoada + torresmo + vinagrete + farofa + couve + banana (250ml)</p>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">
            <button onclick="adicionarDireto('Kit Feijoada Médio (750ml)', ${precoDe("kitMedio")})" class="btn-add" style="background:#212529; width:100%;">+ Kit Médio 750ml (${formatarReais(precoDe("kitMedio"))})</button>
            <button onclick="adicionarDireto('Kit Feijoada Grande (1000ml)', ${precoDe("kitGrande")})" class="btn-add" style="background:#343a40; width:100%;">+ Kit Grande 1000ml (${formatarReais(precoDe("kitGrande"))})</button>
          </div>
        </div>
      `;
    }
  } else if (boxKitFeijoada) {
    boxKitFeijoada.style.display = "none";
  }

  // SEÇÃO FEIJOADA (Mini / Média / Grande): feijoada individual, fora das marmitas.
  // Liga e desliga no Painel do Dono ("Disponibilizar FEIJOADA Hoje").
  let boxFeijoada = document.getElementById("card-feijoada");
  if (cardapioDia.feijoadaAtiva === true) {
    if (!boxFeijoada) {
      const refFeijoada = document.getElementById("card-kit-feijoada") || document.getElementById("card-combo-charuto") || document.getElementById("card-combo-panqueca") || document.getElementById("card-fit-destaque") || (document.getElementById("desc-sugestao") ? document.getElementById("desc-sugestao").closest(".card") : null);
      if (refFeijoada) {
        boxFeijoada = document.createElement("div");
        boxFeijoada.id = "card-feijoada";
        boxFeijoada.className = "card";
        boxFeijoada.style.marginTop = "15px";
        boxFeijoada.style.borderLeft = "5px solid #7b3f00";
        refFeijoada.parentNode.insertBefore(boxFeijoada, refFeijoada.nextSibling);
      }
    }

    if (boxFeijoada) {
      boxFeijoada.style.display = "block";
      boxFeijoada.innerHTML = `
        <img src="img/feijoada.png" onerror="this.style.display='none'" alt="Feijoada" class="foto-prato">
        <div class="card-body">
          <div>
            <span class="badge" style="background:#7b3f00; color:white; padding:3px 8px; border-radius:4px; font-size:0.75rem;">🍲 FEIJOADA</span>
            <h3 style="margin-top:5px; color:#7b3f00;">Feijoada</h3>
            <p class="descricao-prato" style="margin-top:5px;">Arroz, feijoada, couve, farofa, torresmo e vinagrete</p>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">
            ${PRECOS_FEIJOADA.map((f) => `<button onclick="adicionarDireto('${nomeFeijoada(f)}', ${f.preco.toFixed(2)})" class="btn-add" style="background:#7b3f00; width:100%;">+ ${f.nome} ${f.ml}ml (${formatarReais(f.preco)})</button>`).join("")}
          </div>
        </div>
      `;
    }
  } else if (boxFeijoada) {
    boxFeijoada.style.display = "none";
  }

  atualizarStatusLoja();
}

// Status "Aberto/Fechado" e horário de funcionamento (reavaliado a cada 30 s: a loja abre e fecha sozinha)
function atualizarStatusLoja() {
  const statusElement = document.getElementById("status-loja");
  const automatico = cardapioDia.statusLoja === "Automatico";
  const h = horarioDaLoja();
  if (statusElement) {
    if (lojaAbertaAgora()) {
      statusElement.className = "badge badge-aberto";
      statusElement.innerText = "Aberto para Pedidos";
    } else {
      statusElement.className = "badge badge-fechado";
      statusElement.innerText = automatico ? `Fechado no Momento (atendemos das ${h.abre} às ${h.fecha})` : "Fechado no Momento";
    }
  }
  if (automatico) {
    const linha = document.querySelector(".horario-funcionamento");
    if (linha) linha.innerText = `🕒 ${textoDiasAbertos(h.dias)}: ${h.abre} às ${h.fecha}`;
  }
}

function abrirModalPanqueca(nomeItem, preco) {
  if (!lojaAbertaAgora()) {
    alert("Desculpe, a loja está fechada no momento!");
    return;
  }

  panquecaItemTemp = { nome: nomeItem, preco: preco };

  let modalPanqueca = document.getElementById("modal-selecao-panqueca");
  if (!modalPanqueca) {
    modalPanqueca = document.createElement("div");
    modalPanqueca.id = "modal-selecao-panqueca";
    modalPanqueca.className = "modal";
    modalPanqueca.style.display = "none";
    modalPanqueca.style.position = "fixed";
    modalPanqueca.style.top = "0";
    modalPanqueca.style.left = "0";
    modalPanqueca.style.width = "100%";
    modalPanqueca.style.height = "100%";
    modalPanqueca.style.backgroundColor = "rgba(0,0,0,0.75)";
    modalPanqueca.style.zIndex = "99999";
    modalPanqueca.style.justifyContent = "center";
    modalPanqueca.style.alignItems = "center";

    modalPanqueca.innerHTML = `
      <div style="background: #ffffff !important; color: #333 !important; padding: 20px; border-radius: 8px; width: 90%; max-width: 400px; text-align: center; position: relative;">
        <h3 id="titulo-modal-panqueca" style="color: #d9381e; margin-bottom: 10px;">Escolha o Recheio</h3>
        <p style="font-size: 0.9rem; color: #666; margin-bottom: 20px;">Clique na opção desejada para adicionar ao seu pedido:</p>
        
        <button onclick="confirmarRecheioPanqueca('Só Frango')" class="btn-add" style="width: 100%; margin-bottom: 10px; padding: 12px; font-size: 1rem; background: #28a745;">
          🍗 Só Frango
        </button>
        <button onclick="confirmarRecheioPanqueca('Só Carne')" class="btn-add" style="width: 100%; margin-bottom: 10px; padding: 12px; font-size: 1rem; background: #d9381e;">
          🥩 Só Carne
        </button>
        <button onclick="confirmarRecheioPanqueca('Mista (Frango + Carne)')" class="btn-add" style="width: 100%; margin-bottom: 15px; padding: 12px; font-size: 1rem; background: #fd7e14;">
          🌓 Mista (Frango + Carne)
        </button>

        <button onclick="fecharModalPanqueca()" style="background: #6c757d; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; font-size: 0.85rem;">
          Cancelar
        </button>
      </div>
    `;

    document.body.appendChild(modalPanqueca);
  }

  document.getElementById("titulo-modal-panqueca").innerText = `Recheio das Panquecas (${nomeItem})`;
  modalPanqueca.style.display = "flex";
}

function fecharModalPanqueca() {
  const modalPanqueca = document.getElementById("modal-selecao-panqueca");
  if (modalPanqueca) modalPanqueca.style.display = "none";
  panquecaItemTemp = null;
}

function confirmarRecheioPanqueca(recheio) {
  if (!panquecaItemTemp) return;

  carrinho.push({
    nome: `${panquecaItemTemp.nome} (${recheio})`,
    preco: panquecaItemTemp.preco,
    detalhes: null,
    qtd: 1
  });

  const nomeAdicionado = carrinho[carrinho.length - 1].nome;
  fecharModalPanqueca();
  renderizarCarrinho();
  perguntarMaisOuFinalizar(nomeAdicionado);
}

// ==========================================================================
// DEPOIS DE ADICIONAR UM PRATO: "Quer pedir mais alguma coisa ou finalizar?"
// ==========================================================================
function fecharPopupMaisItens() {
  const ov = document.getElementById("popup-mais-itens");
  if (ov) ov.style.display = "none";
}

function irParaFinalizarPedido() {
  fecharPopupMaisItens();
  const alvo = document.getElementById("carrinho-secao");
  if (alvo && alvo.scrollIntoView) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
}

function perguntarMaisOuFinalizar(nomeItem) {
  let ov = document.getElementById("popup-mais-itens");
  if (!ov) {
    ov = document.createElement("div");
    ov.id = "popup-mais-itens";
    document.body.appendChild(ov);
    ov.onclick = function (e) { if (e.target === ov) fecharPopupMaisItens(); };
  }
  const qtd = carrinho.reduce((a, i) => a + (i.qtd || 1), 0);
  const subtotal = carrinho.reduce((a, i) => a + i.preco * (i.qtd || 1), 0);
  ov.style.cssText = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); z-index:100000; display:flex; align-items:center; justify-content:center; padding:16px;";
  ov.innerHTML = `
    <div style="background:#fff; border-radius:12px; padding:20px; max-width:380px; width:100%; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,0.3);">
      <div style="font-size:2rem;">✅</div>
      <h3 style="margin:6px 0; color:#28a745;">Adicionado ao pedido!</h3>
      <p style="margin:0 0 6px 0; font-weight:bold;">${esc(nomeItem)}</p>
      <p style="margin:0 0 14px 0; color:#666; font-size:0.9rem;">${qtd} ${qtd === 1 ? "item" : "itens"} no carrinho · Subtotal ${formatarReais(subtotal)}</p>
      <p style="margin:0 0 12px 0; font-weight:bold;">Deseja pedir mais alguma coisa?</p>
      <button type="button" onclick="fecharPopupMaisItens()" style="width:100%; background:#d9381e; color:#fff; border:none; padding:12px; border-radius:8px; font-weight:bold; font-size:1rem; cursor:pointer; margin-bottom:8px;">➕ Pedir mais</button>
      <button type="button" onclick="irParaFinalizarPedido()" style="width:100%; background:#28a745; color:#fff; border:none; padding:12px; border-radius:8px; font-weight:bold; font-size:1rem; cursor:pointer;">✅ Finalizar pedido</button>
    </div>
  `;
}

function renderizarMarmitasCards() {
  const container = document.getElementById("container-marmitas");
  if (!container) return;
  container.innerHTML = "";

  MARMITAS_TIPOS.forEach(m => {
    container.innerHTML += `
      <div class="card">
        <img src="${m.img}" onerror="this.src='${m.fallbackImg}'" alt="${m.nome}" class="foto-prato">
        <div class="card-body">
          <div>
            <h3>${m.nome}</h3>
            <span style="font-size:0.8rem; color:#666;">Tamanho: ${m.tamanho}</span>
            <p class="descricao-prato">Permite: <strong>${m.maxCarnes} Carne(s)</strong> + <strong>${m.maxGuarnicoes} Acomp.</strong></p>
          </div>
          <div>
            <p class="preco-tag">R$ ${m.preco.toFixed(2).replace('.', ',')}</p>
            <button onclick="abrirModalMontar(${m.id})" class="btn-add">Escolher Itens e Pedir</button>
          </div>
        </div>
      </div>
    `;
  });
}

function alternarExibicaoBebidas(querBebida) {
  const boxBebidas = document.getElementById("box-lista-bebidas");
  if (!boxBebidas) return;

  if (querBebida) {
    boxBebidas.style.display = "block";
  } else {
    boxBebidas.style.display = "none";
  }
}

function renderizarBebidas() {
  const container = document.getElementById("container-bebidas");
  if (!container) return;
  container.innerHTML = "";

  BANCO_BEBIDAS_CATEGORIZADO.forEach(grupo => {
    let htmlGrupo = `
      <div style="margin-bottom: 15px;">
        <h3 style="font-size:0.95rem; color:#d9381e; margin-bottom:8px; border-bottom:2px solid #f2f2f2; padding-bottom:4px;">
          ${grupo.categoria}
        </h3>
    `;

    grupo.itens.forEach(b => {
      const esgotada = bebidaEsgotada(b);
      const precoB = precoDaBebida(b);
      htmlGrupo += `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #f9f9f9;">
          <div>
            <span style="font-size:0.9rem; font-weight:600;${esgotada ? " color:#999; text-decoration:line-through;" : ""}">${b.nome}</span><br>
            ${esgotada
              ? `<small style="color:#dc3545; font-weight:bold;">ESGOTADO</small>`
              : `<small style="color:#28a745; font-weight:bold;">${formatarReais(precoB)}</small>`}
          </div>
          ${esgotada
            ? `<button type="button" disabled class="btn-add" style="padding:4px 10px; font-size:0.8rem; background:#adb5bd; cursor:not-allowed;">Esgotado</button>`
            : `<button type="button" onclick="adicionarDireto('${b.nome}', ${precoB})" class="btn-add" style="padding:4px 10px; font-size:0.8rem;">+ Pedir</button>`}
        </div>
      `;
    });

    htmlGrupo += `</div>`;
    container.innerHTML += htmlGrupo;
  });
}

// ADICIONAIS DA MARMITA
const ADICIONAIS_MARMITA = [
  { nome: "Ovo frito", chave: "adicionalOvo", get preco() { return precoDe(this.chave); } },
  { nome: "Farofa da casa", chave: "adicionalFarofa", get preco() { return precoDe(this.chave); } },
  { nome: "Batata frita", chave: "adicionalBatata", get preco() { return precoDe(this.chave); } }
];

function textoAdicional(a) {
  return `${a.nome} (+ R$ ${a.preco.toFixed(2).replace(".", ",")})`;
}

function abrirModalMontar(idMarmita) {
  if (!lojaAbertaAgora()) {
    alert("Desculpe, a loja esta fechada no momento!");
    return;
  }

  marmitaEmSelecao = MARMITAS_TIPOS.find(m => m.id === idMarmita);

  document.getElementById("modal-titulo-marmita").innerText = `Montar ${marmitaEmSelecao.nome}`;
  document.getElementById("modal-regras-marmita").innerText = `Escolha o feijao, Arroz, ate ${marmitaEmSelecao.maxCarnes} Carne(s), ate ${marmitaEmSelecao.maxGuarnicoes} Acompanhamento(s).`;

  const boxFeijao = document.querySelector("#modal-montar .grid-checkboxes");
  let htmlFeijao = `
    <label class="check-item"><input type="radio" name="opcao-feijao" value="Feijao Normal da Casa" checked onchange="alternarModoFeijoada(false)"> Feijao Normal da Casa (Incluso)</label>
  `;

  // (a feijoada agora tem seção própria, "Feijoada"; não é mais opção das marmitas)

  htmlFeijao += `<label class="check-item"><input type="radio" name="opcao-feijao" value="SEM FEIJAO" onchange="alternarModoFeijoada(false)"> SEM FEIJAO</label>`;

  if (cardapioDia.feijoesEspeciaisAtivos) {
    cardapioDia.feijoesEspeciaisAtivos.forEach(idx => {
      const feijaoEspecial = BANCO_OPCOES.feijoesEspeciais[idx];
      if (feijaoEspecial) {
        htmlFeijao += `<label class="check-item"><input type="radio" name="opcao-feijao" value="${feijaoEspecial}" onchange="alternarModoFeijoada(false)"> ${feijaoEspecial} (Incluso)</label>`;
      }
    });
  }

  htmlFeijao += `<label class="check-item"><input type="radio" name="opcao-feijao" value="Feijao em Pote Separado (145ml)" onchange="alternarModoFeijoada(false)"> Feijao Separado Pote 145ml (+ ${formatarReais(precoDe("feijaoPote"))})</label>`;
  boxFeijao.innerHTML = htmlFeijao;

  const boxBases = document.getElementById("box-bases-dia");
  boxBases.innerHTML = "";
  
  (cardapioDia.basesAtivas || [0]).forEach((idx, i) => {
    const nome = BANCO_OPCOES.bases[idx];
    if (nome) {
      boxBases.innerHTML += `
        <label class="check-item">
          <input type="radio" name="base-opcao" value="${nome}" ${i === 0 ? 'checked' : ''}> ${nome}
        </label>
      `;
    }
  });

  boxBases.innerHTML += `
    <label class="check-item">
      <input type="radio" name="base-opcao" value="SEM ARROZ"> SEM ARROZ
    </label>
  `;

  const boxCarnes = document.getElementById("box-carnes-dia");
  boxCarnes.innerHTML = "";
  (cardapioDia.carnesAtivas || [0]).forEach(idx => {
    const nome = BANCO_OPCOES.carnes[idx] ? esc(itemBase("carnes", BANCO_OPCOES.carnes[idx]).exibicao) : undefined;
    if (nome) {
      if (nome.toLowerCase().includes("panqueca")) {
        boxCarnes.innerHTML += `
          <div style="margin: 6px 0; padding: 6px; background: #fff3cd; border-radius: 4px;">
            <label class="check-item" style="font-weight:bold;">
              <input type="checkbox" name="carne-opcao" value="${nome}"> ${nome}
            </label>
            <div style="margin-left: 20px; font-size: 0.85rem; color: #856404; margin-top: 4px;">
              Recheio: 
              <label style="margin-right:8px;"><input type="radio" name="sabor-panqueca-marmita" value="Só Frango" checked> Só Frango</label>
              <label style="margin-right:8px;"><input type="radio" name="sabor-panqueca-marmita" value="Só Carne"> Só Carne</label>
              <label><input type="radio" name="sabor-panqueca-marmita" value="Mista"> Mista</label>
            </div>
          </div>
        `;
      } else {
        boxCarnes.innerHTML += `
          <label class="check-item">
            <input type="checkbox" name="carne-opcao" value="${nome}"> ${nome}
          </label>
        `;
      }
    }
  });

  listaExtras("carnes").filter((x) => x.ativo).forEach((x) => {
    const nome = esc(nomeExibicaoExtra(x));
    boxCarnes.innerHTML += `
      <label class="check-item">
        <input type="checkbox" name="carne-opcao" value="${nome}"> ${nome}
      </label>
    `;
  });

  const boxGuarnicoes = document.getElementById("box-guarnicoes-dia");
  boxGuarnicoes.innerHTML = "";
  (cardapioDia.guarnicoesAtivas || [0]).forEach(idx => {
    const nome = BANCO_OPCOES.guarnicoes[idx] ? esc(itemBase("guarnicoes", BANCO_OPCOES.guarnicoes[idx]).exibicao) : undefined;
    if (nome) {
      boxGuarnicoes.innerHTML += `
        <label class="check-item">
          <input type="checkbox" name="guarnicao-opcao" value="${nome}"> ${nome}
        </label>
      `;
    }
  });

  listaExtras("guarnicoes").filter((x) => x.ativo).forEach((x) => {
    const nome = esc(x.nome);
    boxGuarnicoes.innerHTML += `
      <label class="check-item">
        <input type="checkbox" name="guarnicao-opcao" value="${nome}"> ${nome}
      </label>
    `;
  });

  const boxSalada = document.getElementById("box-salada-dia");
  if (cardapioDia.saladaAtiva) {
    const descSalada = cardapioDia.saladaDiaDesc || "Salada Mista da Casa";
    boxSalada.parentNode.style.display = "block";
    boxSalada.innerHTML = `
      <label class="check-item"><input type="radio" name="opcao-salada" value="SEM SALADA" checked> SEM SALADA (R$ 0,00)</label>
      <label class="check-item"><input type="radio" name="opcao-salada" value="Salada Pequena (${descSalada}) (+ ${formatarReais(precoDe("saladaPequena"))})"> Salada Pequena: ${descSalada} (+ ${formatarReais(precoDe("saladaPequena"))})</label>
      <label class="check-item"><input type="radio" name="opcao-salada" value="Salada Media (${descSalada}) (+ ${formatarReais(precoDe("saladaMedia"))})"> Salada Média: ${descSalada} (+ ${formatarReais(precoDe("saladaMedia"))})</label>
    `;
  } else {
    boxSalada.parentNode.style.display = "none";
    boxSalada.innerHTML = `<input type="radio" name="opcao-salada" value="SEM SALADA" checked style="display:none;">`;
  }

  const boxAdicionais = document.getElementById("box-adicionais");
  if (boxAdicionais) {
    boxAdicionais.innerHTML = ADICIONAIS_MARMITA.map((a, i) => `
      <label class="check-item"><input type="checkbox" name="adicional-marmita" value="${i}"> ${textoAdicional(a)}</label>
    `).join("");
  }

  document.getElementById("obs-marmita").value = "";
  document.getElementById("modal-montar").style.display = "flex";
}

function alternarModoFeijoada(isFeijoada) {
  const boxBases = document.getElementById("box-bases-dia");
  const boxCarnes = document.getElementById("box-carnes-dia");
  const boxGuarnicoes = document.getElementById("box-guarnicoes-dia");

  if (isFeijoada) {
    boxBases.style.opacity = "0.5";
    boxCarnes.style.opacity = "0.5";
    boxGuarnicoes.style.opacity = "0.5";
    
    document.querySelectorAll('input[name="base-opcao"], input[name="carne-opcao"], input[name="guarnicao-opcao"]').forEach(i => {
      i.checked = false;
      i.disabled = true;
    });
  } else {
    boxBases.style.opacity = "1";
    boxCarnes.style.opacity = "1";
    boxGuarnicoes.style.opacity = "1";

    document.querySelectorAll('input[name="base-opcao"], input[name="carne-opcao"], input[name="guarnicao-opcao"]').forEach(i => {
      i.disabled = false;
    });

    const primeiraBase = document.querySelector('input[name="base-opcao"]');
    if (primeiraBase) primeiraBase.checked = true;
  }
}

function fecharModalMontar() {
  document.getElementById("modal-montar").style.display = "none";
}

function confirmarMontagemMarmita() {
  const opcaoFeijao = document.querySelector('input[name="opcao-feijao"]:checked').value;
  const isFeijoada = (opcaoFeijao === "FEIJOADA COMPLETA");

  let baseSelec = "Arroz Branco";
  let carnesSelec = [];
  let guarnicoesSelec = [];

  if (isFeijoada) {
    baseSelec = "Arroz Branco";
    carnesSelec = ["Feijoada da Casa"];
    guarnicoesSelec = ["Couve refogada", "Farofa da casa", "Torresmo crocante"];
  } else {
    baseSelec = document.querySelector('input[name="base-opcao"]:checked')?.value || "Arroz Branco";
    
    document.querySelectorAll('input[name="carne-opcao"]:checked').forEach(c => {
      let nomeCarne = c.value;
      if (nomeCarne.toLowerCase().includes("panqueca")) {
        const saborP = document.querySelector('input[name="sabor-panqueca-marmita"]:checked')?.value || "Só Frango";
        nomeCarne += ` (${saborP})`;
      }
      carnesSelec.push(nomeCarne);
    });

    guarnicoesSelec = Array.from(document.querySelectorAll('input[name="guarnicao-opcao"]:checked')).map(g => g.value);

    if (carnesSelec.length > marmitaEmSelecao.maxCarnes) {
      alert(`Atencao: A ${marmitaEmSelecao.nome} permite no maximo ${marmitaEmSelecao.maxCarnes} carne(s)!`);
      return;
    }

    if (guarnicoesSelec.length > marmitaEmSelecao.maxGuarnicoes) {
      alert(`Atencao: A ${marmitaEmSelecao.nome} permite no maximo ${marmitaEmSelecao.maxGuarnicoes} acompanhamento(s)!`);
      return;
    }
  }

  const opcaoSaladaEl = document.querySelector('input[name="opcao-salada"]:checked');
  const opcaoSalada = opcaoSaladaEl ? opcaoSaladaEl.value : "SEM SALADA";
  const obs = document.getElementById("obs-marmita").value;
  const adicionaisSelec = Array.from(document.querySelectorAll('input[name="adicional-marmita"]:checked'))
    .map((a) => ADICIONAIS_MARMITA[parseInt(a.value)])
    .filter(Boolean);

  let precoFinalMarmita = marmitaEmSelecao.preco;
  
  if (opcaoFeijao.includes("Pote Separado")) {
    precoFinalMarmita += precoDe("feijaoPote");
  }
  
  if (opcaoSalada.startsWith("Salada Pequena")) {
    precoFinalMarmita += precoDe("saladaPequena");
  } else if (opcaoSalada.startsWith("Salada Media")) {
    precoFinalMarmita += precoDe("saladaMedia");
  }

  carnesSelec.forEach(carne => {
    const adicional = carne.match(/\+ R\$ (\d+(?:,\d+)?)/);
    if (adicional) {
      precoFinalMarmita += parseFloat(adicional[1].replace(",", "."));
    }
  });

  adicionaisSelec.forEach((a) => { precoFinalMarmita += a.preco; });

  const itemPronto = {
    nome: isFeijoada ? `${marmitaEmSelecao.nome} (Feijoada Completa)` : marmitaEmSelecao.nome,
    preco: precoFinalMarmita,
    precoBase: marmitaEmSelecao.preco,
    detalhes: {
      feijao: opcaoFeijao,
      base: baseSelec,
      carnes: carnesSelec,
      guarnicoes: guarnicoesSelec,
      salada: opcaoSalada,
      adicionais: adicionaisSelec.map(textoAdicional),
      obs: obs
    },
    qtd: 1
  };

  carrinho.push(itemPronto);
  fecharModalMontar();
  renderizarCarrinho();
  perguntarMaisOuFinalizar(itemPronto.nome);
}

function adicionarDireto(nome, preco) {
  if (!lojaAbertaAgora()) {
    alert("Loja fechada!");
    return;
  }

  const bebida = achaBebidaPorNome(nome);
  if (bebida && bebidaEsgotada(bebida)) {
    alert(`${nome} acabou! Escolha outra bebida, por favor.`);
    return;
  }

  carrinho.push({
    nome: nome,
    preco: preco,
    detalhes: null,
    qtd: 1
  });
  renderizarCarrinho();
  // bebidas: o cliente costuma pegar várias seguidas, então não interrompe
  if (!bebida) perguntarMaisOuFinalizar(nome);
}

// BOTÃO FIXO DO CARRINHO (aparece quando há itens e a seção do pedido não está na tela)
let carrinhoVisivelNaTela = false;
let observadorCarrinho = null;

function atualizarBarraCarrinho() {
  let barra = document.getElementById("barra-carrinho");
  if (!barra) {
    barra = document.createElement("button");
    barra.id = "barra-carrinho";
    barra.type = "button";
    barra.onclick = function () {
      const alvo = document.getElementById("carrinho-secao");
      if (alvo && alvo.scrollIntoView) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.body.appendChild(barra);
    const secao = document.getElementById("carrinho-secao");
    if (secao && typeof IntersectionObserver !== "undefined") {
      observadorCarrinho = new IntersectionObserver((entradas) => {
        carrinhoVisivelNaTela = entradas.some((e) => e.isIntersecting);
        atualizarBarraCarrinho();
      }, { threshold: 0.05 });
      observadorCarrinho.observe(secao);
    }
  }
  const qtd = carrinho.reduce((a, i) => a + (i.qtd || 1), 0);
  const subtotal = carrinho.reduce((a, i) => a + i.preco * (i.qtd || 1), 0);
  if (qtd === 0 || carrinhoVisivelNaTela) {
    barra.style.display = "none";
    return;
  }
  barra.style.cssText = "position:fixed; left:12px; right:12px; bottom:12px; z-index:9000; display:flex; justify-content:space-between; align-items:center; gap:8px; background:#d9381e; color:#fff; border:none; border-radius:12px; padding:14px 16px; font-size:1rem; font-weight:bold; box-shadow:0 4px 14px rgba(0,0,0,0.35); cursor:pointer; max-width:640px; margin:0 auto;";
  barra.innerHTML = `<span>🛒 ${qtd} ${qtd === 1 ? "item" : "itens"} · ${formatarReais(subtotal)}</span><span>Ver pedido ›</span>`;
}

function renderizarCarrinho() {
  atualizarBarraCarrinho();
  const container = document.getElementById("itens-carrinho");
  if (carrinho.length === 0) {
    container.innerHTML = '<p class="carrinho-vazio">Seu carrinho esta vazio. Escolha um prato acima!</p>';
    atualizarTotais();
    return;
  }

  container.innerHTML = "";
  carrinho.forEach((item, idx) => {
    let detalheHtml = "";
    if (item.detalhes) {
      detalheHtml = `
        <div class="detalhes-item-carrinho">
          • ${item.detalhes.feijao}<br>
          • ${item.detalhes.base}<br>
          • Carnes: ${item.detalhes.carnes.join(", ") || "Nenhuma"}<br>
          • Acomp: ${item.detalhes.guarnicoes.join(", ") || "Nenhum"}<br>
          • Salada: ${item.detalhes.salada}
          ${item.detalhes.adicionais?.length ? `<br>• Adicionais: ${item.detalhes.adicionais.join(", ")}` : ''}
          ${item.detalhes.obs ? `<br>• Obs: ${item.detalhes.obs}` : ''}
        </div>
      `;
    }

    container.innerHTML += `
      <div class="item-carrinho">
        <div>
          <strong>${item.nome}</strong>
          ${detalheHtml}
          <small style="color:#d9381e; font-weight:bold;">R$ ${item.preco.toFixed(2).replace('.', ',')}</small>
        </div>
        <div>
          <button onclick="removerItemCarrinho(${idx})" style="background:#dc3545; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">Remover</button>
        </div>
      </div>
    `;
  });

  atualizarTotais();
}

function removerItemCarrinho(index) {
  carrinho.splice(index, 1);
  renderizarCarrinho();
}

// ==========================================================================
// TAXA DE ENTREGA POR DISTÂNCIA (calculada na Vercel: api/taxa-entrega.js)
// ==========================================================================
const TAXA_ENTREGA_ATIVA = false;

let taxaEntrega = { status: "parado", valor: 0, km: null, chave: "" };
let cidadeUfCep = { cidade: "", uf: "" };
let timerTaxa = null;
let promessaTaxa = null;

function enderecoParaTaxa() {
  if (!TAXA_ENTREGA_ATIVA) return null;
  const select = document.getElementById("cliente-bairro");
  if (!select || select.value === "Retirada") return null;
  const valor = (id) => ((document.getElementById(id) && document.getElementById(id).value) || "").trim();
  const cep = valor("cliente-cep").replace(/\D/g, "");
  const rua = valor("cliente-rua");
  const numero = valor("cliente-numero");
  if (cep.length !== 8 || !rua || !numero || /^buscando/i.test(rua)) return null;
  let bairro = valor("cliente-bairro-nome");
  if (/^buscando/i.test(bairro)) bairro = "";
  return { cep, rua, numero, bairro, cidade: cidadeUfCep.cidade, uf: cidadeUfCep.uf };
}

function comTempoLimite(promessa, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("tempo esgotado")), ms);
    promessa.then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); });
  });
}

function agendarCalculoTaxa() {
  clearTimeout(timerTaxa);
  timerTaxa = setTimeout(() => { calcularTaxaEntrega(); }, 700);
}

function calcularTaxaEntrega() {
  const endereco = enderecoParaTaxa();
  if (!endereco) {
    taxaEntrega = { status: "parado", valor: 0, km: null, chave: "" };
    atualizarTotais();
    return Promise.resolve(taxaEntrega);
  }

  const chave = JSON.stringify(endereco);
  if (taxaEntrega.chave === chave && (taxaEntrega.status === "ok" || taxaEntrega.status === "erro")) {
    return Promise.resolve(taxaEntrega);
  }
  if (taxaEntrega.chave === chave && taxaEntrega.status === "calculando" && promessaTaxa) {
    return promessaTaxa;
  }

  taxaEntrega = { status: "calculando", valor: 0, km: null, chave };
  atualizarTotais();

  promessaTaxa = comTempoLimite(
    fetch("/api/taxa-entrega", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(endereco)
    }).then((r) => r.json()),
    10000
  )
    .then((dados) => {
      if (taxaEntrega.chave !== chave) return taxaEntrega;
      taxaEntrega = (dados && dados.ok)
        ? { status: "ok", valor: Number(dados.taxa) || 0, km: dados.km, chave }
        : { status: "erro", valor: 0, km: null, chave };
    })
    .catch(() => {
      if (taxaEntrega.chave === chave) taxaEntrega = { status: "erro", valor: 0, km: null, chave };
    })
    .then(() => {
      atualizarTotais();
      return taxaEntrega;
    });

  return promessaTaxa;
}

function garantirTaxaEntrega() {
  return calcularTaxaEntrega().then((taxa) => {
    const atual = enderecoParaTaxa();
    if (atual && JSON.stringify(atual) !== taxa.chave) return garantirTaxaEntrega();
    return taxa;
  });
}

function atualizarTotais() {
  const subtotal = carrinho.reduce((acc, i) => acc + (i.preco * i.qtd), 0);
  const reais = (v) => `R$ ${v.toFixed(2).replace('.', ',')}`;
  document.getElementById("txt-subtotal").innerText = reais(subtotal);

  const select = document.getElementById("cliente-bairro");
  const entrega = TAXA_ENTREGA_ATIVA && !!select && select.value !== "Retirada";
  const linhaTaxa = document.getElementById("linha-taxa");
  const rotuloTaxa = document.getElementById("rotulo-taxa");
  const valorTaxa = document.getElementById("txt-taxa");

  let taxa = 0;
  let aviso = "";
  if (linhaTaxa) linhaTaxa.style.display = entrega ? "flex" : "none";

  if (entrega && rotuloTaxa && valorTaxa) {
    rotuloTaxa.innerText = "Taxa de entrega:";
    if (taxaEntrega.status === "ok") {
      taxa = taxaEntrega.valor;
      rotuloTaxa.innerText = `Taxa de entrega (${String(taxaEntrega.km).replace(".", ",")} km):`;
      valorTaxa.innerText = taxa > 0 ? reais(taxa) : "Grátis";
    } else if (taxaEntrega.status === "calculando") {
      valorTaxa.innerText = "calculando...";
    } else if (taxaEntrega.status === "erro") {
      valorTaxa.innerText = "a confirmar";
      aviso = " + taxa a confirmar";
    } else {
      valorTaxa.innerText = "informe CEP e número";
    }
  }

  document.getElementById("txt-total").innerText = reais(subtotal + taxa) + aviso;
}

function trocarPagamento() {
  const pagamento = document.getElementById("cliente-pagamento").value;
  const boxTroco = document.getElementById("box-troco");

  if (pagamento === "Dinheiro") {
    boxTroco.style.display = "block";
    boxTroco.innerHTML = `
      <label for="cliente-troco">Precisa de troco para quanto?</label>
      <input type="text" id="cliente-troco" placeholder="Ex: Troco para R$ 50,00">
    `;
  } else if (pagamento === "Marcar na Conta") {
    boxTroco.style.display = "block";
    boxTroco.innerHTML = `
      <label for="cliente-troco">Nome do Titular da Conta *</label>
      <input type="text" id="cliente-troco" placeholder="Ex: Conta do Sr. Joao" required>
    `;
  } else {
    boxTroco.style.display = "none";
  }
}

function finalizarPedido() {
  if (carrinho.length === 0) {
    alert("Adicione pelo menos um prato ao carrinho!");
    return;
  }
  if (!lojaAbertaAgora()) {
    const h = horarioDaLoja();
    alert(cardapioDia.statusLoja === "Automatico"
      ? `A loja está fechada no momento. Atendemos das ${h.abre} às ${h.fecha}.`
      : "A loja está fechada no momento!");
    return;
  }

  const bebidasQueAcabaram = carrinho.filter((i) => !i.detalhes && achaBebidaPorNome(i.nome) && bebidaEsgotada(achaBebidaPorNome(i.nome)));
  if (bebidasQueAcabaram.length) {
    alert(`Acabou: ${bebidasQueAcabaram.map((i) => i.nome).join(", ")}. Remova do carrinho ou escolha outra bebida.`);
    return;
  }

  const nome = document.getElementById("cliente-nome").value;
  const selectEntrega = document.getElementById("cliente-bairro");
  const isRetirada = (selectEntrega.value === "Retirada");

  const cep = isRetirada ? "" : (document.getElementById("cliente-cep")?.value || "");
  const rua = isRetirada ? "" : (document.getElementById("cliente-rua")?.value || "");
  const numero = isRetirada ? "" : (document.getElementById("cliente-numero")?.value || "");
  const complemento = isRetirada ? "" : (document.getElementById("cliente-complemento")?.value || "");
  const bairroNome = isRetirada ? "" : (document.getElementById("cliente-bairro-nome")?.value || "");
  
  const horarioDesejado = document.getElementById("cliente-horario") ? document.getElementById("cliente-horario").value : "";
  const entregaTexto = isRetirada ? "Retirar no Balcão" : "Entrega a Domicílio";
  const pagamento = document.getElementById("cliente-pagamento").value;
  const campoExtra = document.getElementById("cliente-troco") ? document.getElementById("cliente-troco").value : "";

  if (!nome) {
    alert("Preencha seu nome!");
    return;
  }

  if (!isRetirada && (!cep || !rua || !numero || !bairroNome)) {
    alert("Preencha todos os campos obrigatórios de endereço (CEP, Rua, Número e Bairro)!");
    return;
  }

  if (!horarioDesejado) {
    alert("Por favor, selecione o horário desejado para receber ou retirar seu pedido!");
    return;
  }

  const agora = new Date();
  const [horasPedidas, minutosPedidos] = horarioDesejado.split(":").map(Number);
  
  const tempoPedido = new Date();
  tempoPedido.setHours(horasPedidas, minutosPedidos, 0, 0);

  const diferencaMinutos = Math.round((tempoPedido - agora) / 60000);

  if (isRetirada && diferencaMinutos < 10) {
    alert(`Atenção: Nosso tempo mínimo de preparo para retirada é de 10 minutos!\n\nSeu pedido foi feito às ${agora.getHours().toString().padStart(2, '0')}:${agora.getMinutes().toString().padStart(2, '0')}. Por favor, escolha um horário a partir de ${new Date(agora.getTime() + 10*60000).getHours().toString().padStart(2, '0')}:${new Date(agora.getTime() + 10*60000).getMinutes().toString().padStart(2, '0')}.`);
    return;
  }

  if (!isRetirada && diferencaMinutos < 25) { 
    alert(`Atenção: Nosso tempo mínimo de preparo e entrega é de 30 a 40 minutos!\n\nSeu pedido foi feito às ${agora.getHours().toString().padStart(2, '0')}:${agora.getMinutes().toString().padStart(2, '0')}. Por favor, escolha um horário a partir de ${new Date(agora.getTime() + 30*60000).getHours().toString().padStart(2, '0')}:${new Date(agora.getTime() + 30*60000).getMinutes().toString().padStart(2, '0')}.`);
    return;
  }

  if (pagamento === "Marcar na Conta" && !campoExtra) {
    alert("Preencha o nome do titular da conta!");
    return;
  }

  if (finalizandoPedido) return;
  finalizandoPedido = true;
  setTimeout(() => { finalizandoPedido = false; }, 8000);

  Promise.all([garantirTaxaEntrega(), proximoNumeroPedido()]).then(([taxa, numeroPedido]) => {

  const subtotal = carrinho.reduce((acc, i) => acc + (i.preco * i.qtd), 0);

  const taxaOk = !isRetirada && taxa.status === "ok";
  const taxaValor = taxaOk ? taxa.valor : 0;
  const taxaAConfirmar = TAXA_ENTREGA_ATIVA && !isRetirada && !taxaOk;
  const totalFinal = subtotal + taxaValor;
  const kmTexto = taxaOk ? String(taxa.km).replace(".", ",") : "";
  const reais = (v) => `R$ ${v.toFixed(2).replace('.', ',')}`;
  const camposTaxa = TAXA_ENTREGA_ATIVA
    ? { subtotal: subtotal, taxaEntrega: taxaValor, distanciaKm: taxaOk ? taxa.km : null, taxaAConfirmar: taxaAConfirmar }
    : {};

  const novoPedido = {
    id: agoraCorrigido().getTime(),
    data: dataLocalISO(agoraCorrigido()),
    numeroPedido: numeroPedido,
    dataHora: agoraCorrigido().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    nome: nome,
    tipo: entregaTexto,
    enderecoCompleto: isRetirada ? "Retirada no Balcão" : `${rua}, Nº ${numero}${complemento ? ' (' + complemento + ')' : ''} - Bairro ${bairroNome}`,
    horarioDesejado: horarioDesejado,
    pagamento: pagamento + (campoExtra ? ` (${campoExtra})` : ""),
    trocoPara: pagamento === "Dinheiro" ? lerValorEmReais(campoExtra) : null,
    itensResumo: carrinho.map((i) => ({ nome: i.nome, preco: Number(i.precoBase !== undefined ? i.precoBase : i.preco) || 0 })),
    ...camposTaxa,
    total: totalFinal,
    impresso: false,
    itensDetalhados: carrinho.map(item => {
      let det = item.nome;
      if (item.detalhes) {
        det += ` | ${item.detalhes.feijao} | ${item.detalhes.base}`;
        if (item.detalhes.carnes?.length) det += ` | Carnes: ${item.detalhes.carnes.join(", ")}`;
        if (item.detalhes.guarnicoes?.length) det += ` | Acomp: ${item.detalhes.guarnicoes.join(", ")}`;
        if (item.detalhes.salada) det += ` | Salada: ${item.detalhes.salada}`;
        if (item.detalhes.adicionais?.length) det += ` | Adicionais: ${item.detalhes.adicionais.join(", ")}`;
        if (item.detalhes.obs) det += ` | Obs: ${item.detalhes.obs}`;
      }
      return det;
    })
  };

  if (!isRetirada) {
    salvarDadosCliente(nome, cep, rua, numero, complemento, bairroNome, cidadeUfCep.cidade, cidadeUfCep.uf, "Entrega", pagamento);
  } else {
    salvarDadosCliente(nome, "", "", "", "", "", "", "", "Retirada", pagamento);
  }

  let textoItens = "";
  carrinho.forEach((item, i) => {
    textoItens += `*${i+1}. ${item.nome}* - R$ ${item.preco.toFixed(2).replace('.', ',')}\n`;
    if (item.detalhes) {
      if (item.detalhes.feijao) textoItens += `   - ${item.detalhes.feijao}\n`;
      if (item.detalhes.base) textoItens += `   - ${item.detalhes.base}\n`;
      if (item.detalhes.carnes && item.detalhes.carnes.length > 0) {
        item.detalhes.carnes.forEach(c => textoItens += `   - ${c}\n`);
      }
      if (item.detalhes.guarnicoes && item.detalhes.guarnicoes.length > 0) {
        item.detalhes.guarnicoes.forEach(g => textoItens += `   - ${g}\n`);
      }
      if (item.detalhes.salada) textoItens += `   - Salada: ${item.detalhes.salada}\n`;
      if (item.detalhes.adicionais?.length) textoItens += `   - Adicionais: ${item.detalhes.adicionais.join(", ")}\n`;
      if (item.detalhes.obs) textoItens += `   - Obs: ${item.detalhes.obs}\n`;
    }
    textoItens += `\n`;
  });

  let msg = `*NOVO PEDIDO${numeroPedido ? ' Nº ' + numeroPedido : ''} - ROTISSERIA CASTELLO*\n\n`;
  msg += `*ITENS DO PEDIDO:*\n${textoItens}`;
  msg += `*Tipo de Pedido:* ${entregaTexto}\n`;
  if (isRetirada) {
    msg += `*Horário para Retirar:* *${horarioDesejado}* (Prazo est.: 10 min)\n`;
  } else {
    msg += `*Horário Desejado:* *${horarioDesejado}* (Prazo est.: 30-40 min)\n`;
  }
  if (TAXA_ENTREGA_ATIVA && !isRetirada) {
    msg += `*Subtotal:* ${reais(subtotal)}\n`;
    msg += taxaOk
      ? `*Taxa de entrega (${kmTexto} km):* ${taxaValor > 0 ? reais(taxaValor) : "Grátis"}\n`
      : `*Taxa de entrega:* a confirmar\n`;
  }
  msg += `*TOTAL DO PEDIDO:* *${reais(totalFinal)}*${taxaAConfirmar ? " (+ taxa de entrega a confirmar)" : ""}\n\n`;
  msg += `*DADOS DO CLIENTE:*\n`;
  msg += `*Nome:* ${nome}\n`;
  
  if (!isRetirada) {
    msg += `*CEP:* ${cep}\n`;
    msg += `*Endereço:* ${rua}, Nº ${numero}${complemento ? ' (' + complemento + ')' : ''}\n`;
    msg += `*Bairro:* ${bairroNome}\n`;
  }
  
  if (pagamento === "Marcar na Conta") {
    msg += `*Forma de Pagamento:* Marcar na Conta (Titular: ${campoExtra})\n`;
  } else {
    msg += `*Forma de Pagamento:* ${pagamento}\n`;
  }

  if (pagamento === "Dinheiro" && campoExtra) msg += `*Troco para:* ${campoExtra}\n`;
  if (pagamento === "Pix") msg += `\n*Chave Pix (CNPJ):* ${CONFIG.chavePix}\n`;

  const urlWhatsapp = `https://wa.me/${CONFIG.telefoneWhatsapp}?text=${encodeURIComponent(msg)}`;
  
  database.ref("pedidos").push(novoPedido)
    .then(() => {
      finalizandoPedido = false;
      window.location.href = urlWhatsapp;
    })
    .catch((erro) => {
      console.error("Erro ao salvar no relatório:", erro);
      finalizandoPedido = false;
      window.location.href = urlWhatsapp;
    });

  });
}

let finalizandoPedido = false;

function proximoNumeroPedido() {
  const dia = dataLocalISO(agoraCorrigido());
  return new Promise((resolve) => {
    const limite = setTimeout(() => resolve(null), 4000);
    database.ref(`contadores/${dia}`).transaction(
      (atual) => (Number(atual) || 0) + 1,
      (erro, confirmado, snapshot) => {
        clearTimeout(limite);
        if (erro || !confirmado) {
          console.error("Não foi possível gerar o número do pedido:", erro);
          resolve(null);
        } else {
          resolve(snapshot.val());
        }
      }
    );
  });
}