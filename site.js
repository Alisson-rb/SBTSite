const $ = selector => document.querySelector(selector);
const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
const compact = matchMedia("(max-width:900px)");

function element(tag, label, className) {
  const node = document.createElement(tag);
  if (label) node.textContent = label;
  if (className) node.className = className;
  return node;
}

function card(parent, title, description) {
  const item = element("article", "", "card");
  item.append(element("h3", title), element("p", description));
  $(parent).append(item);
  return item;
}

const types = [
  ["Iniciantes", "Fundamentos, posições e primeiros movimentos para começar do zero."],
  ["Intermediários", "Refinamento das técnicas e aplicação em sparrings."],
  ["Avançados", "Aperfeiçoamento técnico e tático para praticantes experientes."],
  ["Kids 1 · 4 a 6 anos", "Atividades adaptadas à idade no Tatame I."],
  [
    "Kids 2 · 7 a 11 anos",
    "Aprendizado técnico, disciplina e convivência pelo método Winners, com atenção à prevenção do bullying."
  ],
  ["Treinamento feminino", "Turma de iniciantes e intermediárias no Tatame II."],
  ["No-Gi", "Treino sem kimono para iniciantes e intermediários."]
];
types.forEach(([name, desc]) => card("#modalidades", name, desc));

const dialog = $("dialog");

function present(title, ...nodes) {
  const heading = element("h3", title);
  heading.id = "detalhe-titulo";
  $("#detalhe").replaceChildren(heading, ...nodes);
  dialog.showModal();
}
$(".close").onclick = () => dialog.close();

function photoButton(record) {
  const button = element("button", "", "photo");
  const img = element("img");
  img.src = record.foto;
  img.alt = record.nome;
  img.loading = "lazy";
  button.append(img);
  button.setAttribute("aria-label", "Ampliar imagem: " + record.nome);
  button.onclick = () => {
    const content = [img.cloneNode()];
    if (record.descricao) content.push(element("p", record.descricao));
    present(record.nome, ...content);
  };
  return button;
}

if (academia.galeria.length) {
  academia.galeria.forEach(record => {
    const item = card("#fotos", record.nome, record.descricao);
    item.prepend(photoButton(record));
  });
  $("#galeria").hidden = false;
  $('nav a[href="#galeria"]').hidden = false;
}

days.forEach((day, index) => $("#dia").add(new Option(day, index + 1)));

function schedule() {
  const table = element("table"),
    head = table.createTHead().insertRow(),
    body = table.createTBody();
  const columns = compact.matches ? [0, Number($("#dia").value)] : [0, 1, 2, 3, 4, 5];
  columns.forEach(i => {
    const cell = element("th", ["Horário", ...days][i]);
    cell.scope = "col";
    head.append(cell);
  });
  horarios.filter(row => !compact.matches || row[columns[1]] !== "—").forEach(row => {
    const line = body.insertRow();
    columns.forEach(i => {
      const cell = element(i ? "td" : "th", row[i]);
      if (!i) cell.scope = "row";
      line.append(cell);
    });
  });
  $("#grade").replaceChildren(table);
}

schedule();
compact.addEventListener("change", schedule);
$("#dia").onchange = schedule;

const plans = [
  ["Mensal · Adultos", "189,90", "Sem trancamento ou estorno."],
  ["Mensal · Crianças e adolescentes", "199,90", "Sem trancamento ou estorno."],
  [
    "Semestral",
    "169,90",
    "6x no cartão. 20 dias de trancamento.",
    "Economia de R$ 20,00 por mês em relação ao plano mensal para adultos."
  ],
  [
    "Anual",
    "150,00",
    "12x no cartão. 20 dias de trancamento.",
    "Economia de R$ 39,90 por mês em relação ao plano mensal para adultos."
  ],
  ["Policiais / Forças Armadas", "169,90", "Apresentar identidade funcional."],
  ["Diária", "49,90", "Aulas durante a semana."]
];

const address = "Av. Homero Castelo Branco, 3061, Teresina, PI";
const route = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address);
$(".rota").href = route;
$("iframe").src = "https://maps.google.com/maps?q=" + encodeURIComponent(address) + "&output=embed";
const number = academia.whatsapp.replace(/\D/g, "");
const whatsapp = number ? "https://wa.me/" + number : "";

if (whatsapp) {
  const message = "Olá! Gostaria de saber mais sobre as mensalidades.";
  $("#whatsapp-mensalidades").href = whatsapp + "?text=" + encodeURIComponent(message);
}

function interest(subject) {
  if (whatsapp) {
    const message = "Olá! Tenho interesse em " + subject + ".";
    window.location.assign(whatsapp + "?text=" + encodeURIComponent(message));
    return;
  }
  const link = element("a", "Como chegar ↗", "btn");
  link.href = route;
  link.target = "_blank";
  link.rel = "noopener";
  present(
    subject,
    element("p", "Para consultar a equipe, visite a Academia Ricardo Paraguassu, na " + address + "."),
    link
  );
}

plans.forEach(([name, value, terms, savings], index) => {
  const item = card("#precos", name, "");
  item.classList.add("price");
  item.querySelector("p").remove();
  item.append(
    element("strong", "R$ " + value),
    element("small", index === 5 ? "por diária" : "por mês"),
    element("p", terms)
  );
  if (savings) {
    item.classList.add("featured");
    item.append(element("small", savings));
  }
  const button = element("button", "Tenho interesse ↗", "btn");
  button.onclick = () => interest(name);
  item.append(button);
});

document.querySelectorAll(".social").forEach(group => {
  [
    ["WhatsApp", whatsapp],
    ["Instagram", academia.instagram ? "https://www.instagram.com/" + encodeURIComponent(academia.instagram) : ""]
  ].forEach(([label, url], i) => {
    if (i) group.append(" · ");
    const node = element(url ? "a" : "span", url ? label : label + " em breve");
    if (url) node.href = url;
    group.append(node);
  });
});

$("#experimental").textContent = academia.aulaExperimental;
$("#menu").onclick = () =>
  $("#menu").setAttribute("aria-expanded", String($("#nav").classList.toggle("open")));
$("#nav").onclick = () => {
  $("#nav").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", "false");
};
