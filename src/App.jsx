import { useEffect, useRef, useState } from "react";
import "./App.css";

const translations = {
  RU: {
    slogan: ["Решаем.", "Создаём.", "Развиваем."],
    heroMeta: "Работаем с запросами из разных стран", category: "Что нужно сделать", choose: "Выберите категорию",
    cats: ["Сайт", "Дизайн / логотип", "Боты / автоматизация", "Тексты / переводы", "Маркетинг / реклама", "Помощь бизнесу", "Другая задача"],
    phTask: "Что нужно сделать, для кого и к какому сроку", error: "Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.",
    tagline: "Решаем любые онлайн-задачи",
    title: "Ваш надёжный партнёр для любых задач",
    subtitle: "Сайты, дизайн, боты, тексты, переводы, маркетинг и помощь бизнесу — в одном месте.",
    primary: "Оставить заявку",
    secondary: "Посмотреть услуги",
    menu: "МЕНЮ",
    links: ["Главная", "О FixAll", "Услуги", "Как мы работаем", "Частые вопросы", "Контакты"],
    menuTitle: "Чем мы можем помочь?",
    menuText: "Выберите раздел или расскажите нам о своей задаче.",
    servicesTitle: "Чем занимается FixAll",
    servicesLead: "Подключаем подходящих специалистов и помогаем довести задачу до результата.",
    services: [
      ["Сайты и веб-разработка", "Сайты компаний, лендинги, интернет-проекты и доработки."],
      ["Дизайн и визуал", "Логотипы, фирменный стиль, баннеры и материалы для бизнеса."],
      ["Боты и автоматизация", "Telegram-боты, формы, интеграции и автоматизация процессов."],
      ["Тексты и переводы", "Тексты для сайтов, описания, редактура и переводы."],
      ["Маркетинг и продвижение", "Идеи продвижения, контент, реклама и работа с присутствием онлайн."],
      ["Помощь бизнесу", "Подготовка запуска, документы и организационные задачи."]
    ],
    processTitle: "Понятный процесс — от задачи до результата",
    steps: [["01", "Расскажите о задаче", "Опишите, что нужно сделать и какой результат вы ожидаете."], ["02", "Получите оценку", "Мы уточним детали, сроки, стоимость и подходящий формат работы."], ["03", "Подтвердите заказ", "После согласования условий мы приступим к выполнению."], ["04", "Получите результат", "Передадим готовую работу и согласуем необходимые правки."]],
    aboutTitle: "О FixAll",
    aboutText: "FixAll — сервис для людей и компаний, которым нужна практическая помощь с цифровыми и организационными задачами. Мы принимаем запрос, оцениваем его и подбираем подходящий способ выполнения.",
    aboutNote: "Каждая задача оценивается отдельно. Сроки и стоимость подтверждаются до начала работы.",
    faqTitle: "Частые вопросы",
    faqs: [["С какими задачами можно обратиться?", "Сайт, дизайн, бот, текст, перевод, маркетинг или другая задача — отправьте описание, и мы оценим, сможем ли помочь."], ["Сколько стоит работа?", "Стоимость зависит от объёма и сложности. Сначала мы уточняем задачу и сообщаем цену до начала выполнения."], ["Когда будет готов результат?", "Срок зависит от задачи. Мы согласуем его с вами до подтверждения заказа."], ["Можно ли обратиться на другом языке?", "Да. Вы можете отправить запрос на удобном языке."]],
    contactTitle: "Расскажите, что нужно сделать",
    contactText: "Опишите задачу — мы свяжемся с вами, уточним детали и подготовим предложение.",
    name: "Ваше имя",
    email: "Email или Telegram",
    task: "Кратко опишите задачу (необязательно)",
    send: "Отправить заявку",
    footer: "Решаем задачи. Помогаем двигаться дальше.",
    sent: "Спасибо! Заявка отправлена. Мы свяжемся с вами, уточним детали и согласуем стоимость и сроки."
  },
  EN: {
    slogan: ["We solve.", "We build.", "We grow."],
    heroMeta: "We handle requests from different countries", category: "What do you need", choose: "Choose a category",
    cats: ["Website", "Design / logo", "Bots / automation", "Content / translation", "Marketing / advertising", "Business support", "Other task"],
    phTask: "What you need, for whom and by when", error: "Could not send your request. Check your connection and try again.",
    tagline: "We solve online tasks",
    title: "Your reliable partner for every task",
    subtitle: "Websites, design, bots, content, translations, marketing and business support — all in one place.",
    primary: "Send a request", secondary: "Explore services", menu: "MENU",
    links: ["Home", "About FixAll", "Services", "How it works", "FAQ", "Contact"],
    menuTitle: "How can we help?", menuText: "Choose a section or tell us what you need.",
    servicesTitle: "What FixAll does", servicesLead: "We match your task with a suitable specialist and help move it towards a result.",
    services: [["Websites & development", "Business websites, landing pages and web projects."],["Design & visuals", "Logos, brand identity, banners and business materials."],["Bots & automation", "Telegram bots, forms, integrations and workflow automation."],["Content & translation", "Website copy, descriptions, editing and translations."],["Marketing & growth", "Promotion ideas, content, advertising and online presence."],["Business support", "Launch preparation, documents and operational tasks."]],
    processTitle: "A clear process, from request to result",
    steps: [["01","Tell us about your task","Describe what you need and the result you expect."],["02","Get an estimate","We clarify the scope, timeline, price and best approach."],["03","Confirm the order","Once the details are agreed, work can begin."],["04","Receive the result","We deliver the work and discuss any necessary revisions."]],
    aboutTitle: "About FixAll", aboutText: "FixAll helps individuals and businesses with practical digital and operational tasks. We review each request, estimate it and find an appropriate way to get it done.", aboutNote: "Every task is assessed individually. Price and timeline are confirmed before work starts.",
    faqTitle: "Frequently asked questions", faqs: [["What can I ask FixAll to do?","Websites, design, bots, content, translations, marketing or another task — send us a description and we will assess it."],["How much does it cost?","The price depends on scope and complexity. We provide an estimate before work begins."],["How long will it take?","Timing depends on the task and is agreed before the order is confirmed."],["Can I contact you in another language?","Yes. Send your request in the language you are comfortable with."]],
    contactTitle: "Tell us what you need", contactText: "Describe your task. We will get in touch, clarify the details and prepare an offer.", name: "Your name", email: "Email or Telegram", task: "Briefly describe your task (optional)", send: "Send request", footer: "Solving tasks. Helping you move forward.", sent: "Thank you! Your request has been sent. We will contact you, clarify the details and agree on price and timeline."
  },
  IT: {
    slogan: ["Risolviamo.", "Creiamo.", "Cresciamo."],
    heroMeta: "Gestiamo richieste da diversi Paesi", category: "Di cosa hai bisogno", choose: "Scegli una categoria",
    cats: ["Sito web", "Design / logo", "Bot / automazione", "Testi / traduzioni", "Marketing / pubblicità", "Supporto alle attività", "Altra richiesta"],
    phTask: "Cosa ti serve, per chi e entro quando", error: "Invio non riuscito. Controlla la connessione e riprova.",
    tagline: "Risolviamo attività online", title: "Il tuo partner affidabile per ogni progetto",
    subtitle: "Siti web, design, bot, testi, traduzioni, marketing e supporto alle attività — in un unico posto.",
    primary: "Invia una richiesta", secondary: "Scopri i servizi", menu: "MENU",
    links: ["Home", "Chi è FixAll", "Servizi", "Come funziona", "FAQ", "Contatti"], menuTitle: "Come possiamo aiutarti?", menuText: "Scegli una sezione o raccontaci la tua esigenza.",
    servicesTitle: "Di cosa si occupa FixAll", servicesLead: "Individuiamo il professionista adatto e ti aiutiamo a raggiungere il risultato.",
    services: [["Siti web e sviluppo", "Siti aziendali, landing page e progetti web."],["Design e grafica", "Loghi, identità visiva, banner e materiali aziendali."],["Bot e automazione", "Bot Telegram, moduli, integrazioni e automazioni."],["Testi e traduzioni", "Testi per siti, descrizioni, revisione e traduzioni."],["Marketing e promozione", "Strategie, contenuti, pubblicità e presenza online."],["Supporto alle attività", "Preparazione al lancio, documenti e attività organizzative."]],
    processTitle: "Un processo semplice, dalla richiesta al risultato", steps: [["01","Raccontaci la tua esigenza","Descrivi cosa serve e quale risultato desideri."],["02","Ricevi una valutazione","Definiamo dettagli, tempi, prezzo e modalità."],["03","Conferma l'ordine","Dopo aver concordato tutto, iniziamo il lavoro."],["04","Ricevi il risultato","Consegniamo il lavoro e concordiamo eventuali modifiche."]],
    aboutTitle: "Chi è FixAll", aboutText: "FixAll aiuta privati e aziende con attività digitali e organizzative. Esaminiamo ogni richiesta e individuiamo il modo più adatto per realizzarla.", aboutNote: "Ogni richiesta viene valutata singolarmente. Prezzo e tempi sono confermati prima dell'inizio.",
    faqTitle: "Domande frequenti", faqs: [["Per quali attività posso contattarvi?","Siti web, design, bot, testi, traduzioni, marketing o altro: inviaci una descrizione."],["Quanto costa?","Il prezzo dipende dall'attività. Forniamo una stima prima di iniziare."],["Quanto tempo serve?","I tempi dipendono dal progetto e vengono concordati in anticipo."],["Posso scrivervi in un'altra lingua?","Sì, puoi inviare la richiesta nella lingua che preferisci."]],
    contactTitle: "Raccontaci cosa ti serve", contactText: "Descrivi la tua richiesta: ti contatteremo per chiarire i dettagli e preparare una proposta.", name: "Il tuo nome", email: "Email o Telegram", task: "Descrivi brevemente la richiesta (facoltativo)", send: "Invia richiesta", footer: "Risolviamo problemi. Ti aiutiamo ad andare avanti.", sent: "Grazie! Richiesta inviata. Ti contatteremo per chiarire i dettagli e concordare prezzo e tempi."
  },
  RO: {
    slogan: ["Rezolvăm.", "Creăm.", "Dezvoltăm."],
    heroMeta: "Primim cereri din diferite țări", category: "De ce ai nevoie", choose: "Alege o categorie",
    cats: ["Site web", "Design / logo", "Boți / automatizare", "Texte / traduceri", "Marketing / publicitate", "Sprijin pentru afaceri", "Altă sarcină"],
    phTask: "Ce ai nevoie, pentru cine și până când", error: "Cererea nu a putut fi trimisă. Verifică conexiunea și încearcă din nou.",
    tagline: "Rezolvăm sarcini online", title: "Partenerul tău de încredere pentru orice sarcină",
    subtitle: "Site-uri, design, boți, texte, traduceri, marketing și sprijin pentru afaceri — într-un singur loc.",
    primary: "Trimite o cerere", secondary: "Vezi serviciile", menu: "MENIU",
    links: ["Acasă", "Despre FixAll", "Servicii", "Cum lucrăm", "Întrebări", "Contact"], menuTitle: "Cu ce te putem ajuta?", menuText: "Alege o secțiune sau spune-ne de ce ai nevoie.",
    servicesTitle: "Ce face FixAll", servicesLead: "Identificăm specialistul potrivit și te ajutăm să ajungi la rezultat.",
    services: [["Site-uri și dezvoltare", "Site-uri pentru companii, pagini de prezentare și proiecte web."],["Design și identitate", "Logo-uri, identitate vizuală, bannere și materiale."],["Boți și automatizare", "Boți Telegram, formulare, integrări și automatizări."],["Texte și traduceri", "Texte pentru site-uri, descrieri, editare și traduceri."],["Marketing și promovare", "Idei de promovare, conținut, publicitate și prezență online."],["Sprijin pentru afaceri", "Pregătirea lansării, documente și sarcini organizatorice."]],
    processTitle: "Un proces clar, de la cerere la rezultat", steps: [["01","Spune-ne despre sarcină","Descrie ce ai nevoie și ce rezultat aștepți."],["02","Primești o estimare","Clarificăm detaliile, termenul, prețul și abordarea."],["03","Confirmi comanda","După ce stabilim condițiile, începem lucrul."],["04","Primești rezultatul","Predăm lucrarea și discutăm eventualele modificări."]],
    aboutTitle: "Despre FixAll", aboutText: "FixAll ajută persoanele și companiile cu sarcini digitale și organizatorice. Analizăm fiecare cerere și alegem o metodă potrivită de realizare.", aboutNote: "Fiecare sarcină este evaluată individual. Prețul și termenul sunt confirmate înainte de începere.",
    faqTitle: "Întrebări frecvente", faqs: [["Cu ce solicitări vă pot contacta?","Site-uri, design, boți, texte, traduceri, marketing sau alte sarcini."],["Cât costă?","Prețul depinde de volum și complexitate. Îți comunicăm estimarea înainte de începere."],["Cât durează?","Termenul depinde de sarcină și este stabilit în prealabil."],["Pot scrie în altă limbă?","Da. Trimite cererea în limba preferată."]],
    contactTitle: "Spune-ne de ce ai nevoie", contactText: "Descrie sarcina. Te vom contacta pentru detalii și o ofertă.", name: "Numele tău", email: "Email sau Telegram", task: "Descrie pe scurt sarcina (opțional)", send: "Trimite cererea", footer: "Rezolvăm sarcini. Te ajutăm să mergi mai departe.", sent: "Mulțumim! Cererea a fost trimisă. Te vom contacta pentru detalii și pentru a stabili prețul și termenul."
  },
  ES: {
    slogan: ["Resolvemos.", "Creamos.", "Crecemos."],
    heroMeta: "Atendemos solicitudes de distintos países", category: "Qué necesitas", choose: "Elige una categoría",
    cats: ["Sitio web", "Diseño / logotipo", "Bots / automatización", "Textos / traducciones", "Marketing / publicidad", "Apoyo empresarial", "Otra tarea"],
    phTask: "Qué necesitas, para quién y para cuándo", error: "No se pudo enviar la solicitud. Comprueba la conexión e inténtalo de nuevo.",
    tagline: "Resolvemos tareas online", title: "Tu socio de confianza para cualquier tarea",
    subtitle: "Webs, diseño, bots, textos, traducciones, marketing y apoyo empresarial — todo en un solo lugar.",
    primary: "Enviar solicitud", secondary: "Ver servicios", menu: "MENÚ",
    links: ["Inicio", "Sobre FixAll", "Servicios", "Cómo trabajamos", "Preguntas", "Contacto"], menuTitle: "¿Cómo podemos ayudarte?", menuText: "Elige una sección o cuéntanos qué necesitas.",
    servicesTitle: "Qué hace FixAll", servicesLead: "Buscamos al especialista adecuado y te ayudamos a alcanzar el resultado.",
    services: [["Web y desarrollo", "Webs para empresas, páginas de aterrizaje y proyectos digitales."],["Diseño e identidad", "Logotipos, identidad visual, banners y materiales."],["Bots y automatización", "Bots de Telegram, formularios, integraciones y automatizaciones."],["Textos y traducciones", "Textos web, descripciones, edición y traducciones."],["Marketing y promoción", "Ideas de promoción, contenido, publicidad y presencia online."],["Apoyo empresarial", "Preparación de lanzamientos, documentos y tareas organizativas."]],
    processTitle: "Un proceso claro, de la solicitud al resultado", steps: [["01","Cuéntanos tu tarea","Describe qué necesitas y qué resultado esperas."],["02","Recibe una estimación","Aclaramos el alcance, el plazo, el precio y el enfoque."],["03","Confirma el pedido","Cuando acordemos los detalles, comenzaremos."],["04","Recibe el resultado","Entregamos el trabajo y acordamos los cambios necesarios."]],
    aboutTitle: "Sobre FixAll", aboutText: "FixAll ayuda a particulares y empresas con tareas digitales y organizativas. Revisamos cada solicitud y buscamos la forma adecuada de realizarla.", aboutNote: "Cada tarea se evalúa individualmente. El precio y el plazo se confirman antes de empezar.",
    faqTitle: "Preguntas frecuentes", faqs: [["¿Qué tareas puedo solicitar?","Webs, diseño, bots, textos, traducciones, marketing u otra tarea. Envíanos una descripción."],["¿Cuánto cuesta?","El precio depende del alcance y la complejidad. Te damos una estimación antes de empezar."],["¿Cuánto tardará?","El plazo depende de la tarea y se acuerda antes de confirmar el pedido."],["¿Puedo escribir en otro idioma?","Sí. Puedes enviar tu solicitud en el idioma que prefieras."]],
    contactTitle: "Cuéntanos qué necesitas", contactText: "Describe tu tarea. Nos pondremos en contacto para aclarar los detalles y preparar una propuesta.", name: "Tu nombre", email: "Email o Telegram", task: "Describe brevemente tu tarea (opcional)", send: "Enviar solicitud", footer: "Resolvemos tareas. Te ayudamos a avanzar.", sent: "¡Gracias! Solicitud enviada. Nos pondremos en contacto contigo para aclarar los detalles y acordar el precio y el plazo."
  }
};

const serviceIcons = ["globe", "pen", "bot", "languages", "chart", "briefcase"];
const iconPaths = {
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
  pen: <><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"/><path d="m14.5 7.5 3 3"/></>,
  bot: <><rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 3v4M8 12h.01M16 12h.01M9 16h6"/></>,
  languages: <><path d="m4 5 7 0M7.5 3v2c0 5-2 8-5 10M4 9c1 2 3 4 5 5M13 20l5-12 5 12M15 16h6"/></>,
  chart: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-7"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  check: <><path d="m5 12 4 4L19 6"/></>,
  spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></>
};
function Icon({ name, size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name] || iconPaths.spark}</svg>;
}
function BrandMark() {
  return <span className="brand-mark" aria-hidden="true">
    <svg viewBox="0 0 44 44" fill="none">
      <path d="M11 22 22 11l11 11-11 11L11 22Z" stroke="currentColor" strokeWidth="2.6"/>
      <path d="M22 11v22M11 22h22" stroke="currentColor" strokeWidth="2.2" opacity=".8"/>
      <circle cx="22" cy="22" r="4.3" fill="currentColor"/>
    </svg>
  </span>;
}



const CATEGORY_RU = ["Сайт", "Дизайн / логотип", "Боты / автоматизация", "Тексты / переводы", "Маркетинг / реклама", "Помощь бизнесу", "Другая задача"];

function LeadForm({ t, language }) {
  const [status, setStatus] = useState("idle");
  const submitLead = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const category = CATEGORY_RU[Number(data.get("category"))] || CATEGORY_RU[CATEGORY_RU.length - 1];
    const description = String(data.get("task") || "").trim();
    setStatus("sending");
    try {
      const response = await fetch("https://fixall-leads.fixall.workers.dev/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          contact: data.get("contact"),
          service: `${category} · ${language}`,
          message: description || "(описание не указано)",
          website: data.get("website"),
        }),
      });
      const result = await response.json();
      if (!result.ok) throw new Error("send failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };
  return (
    <form className="contact-form" onSubmit={submitLead} data-reveal="scale">
      <label>{t.category}
        <select required name="category" defaultValue="">
          <option value="" disabled>{t.choose}</option>
          {t.cats.map((label, index) => <option key={index} value={index} style={{ background: "#0a1527", color: "#f4f7ff" }}>{label}</option>)}
        </select>
      </label>
      <label>{t.name}<input required name="name" maxLength="100" autoComplete="name" /></label>
      <label>{t.email}<input required name="contact" maxLength="150" placeholder="email · Telegram · WhatsApp" /></label>
      <label>{t.task}<textarea name="task" rows="4" maxLength="2800" placeholder={t.phTask} /></label>
      <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0 }} />
      <button className="button button-primary" type="submit" disabled={status === "sending"}>{t.send}<Icon name="arrow" size={19}/></button>
      {status === "sent" && <p className="form-message form-ok" role="status"><Icon name="check" size={18}/><span>{t.sent}</span></p>}
      {status === "error" && <p className="form-message form-error" role="alert"><span>{t.error}</span></p>}
    </form>
  );
}

const STARS = Array.from({ length: 26 }, (_, i) => ({ x: `${(i * 37 + 11) % 100}%`, y: `${(i * 61 + 7) % 100}%`, s: 1 + (i % 3), d: 3 + (i % 5) }));

function Globe() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas && canvas.getContext("2d");
    if (!ctx) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = window.innerWidth < 700 ? 950 : 1800;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const base = [];
    for (let i = 0; i < N; i += 1) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const x = Math.cos(golden * i) * r;
      const z = Math.sin(golden * i) * r;
      base.push([x, y, z, Math.sin(x * 4.2 + 1.3) * Math.cos(y * 3.6 - 0.4) + Math.sin(z * 5.1 + y * 2.2) > 0.02]);
    }
    const rings = [
      { rx: 1.5, ry: 0.5, rot: -0.5, spd: 0.55 },
      { rx: 1.3, ry: 0.34, rot: 0.75, spd: -0.4 },
      { rx: 1.75, ry: 0.68, rot: 0.15, spd: 0.25 },
    ];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const proj = new Float32Array(N * 3);
    let w = 0, h = 0, raf = 0, running = false;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawRings = (cx, cy, R, t, front) => {
      rings.forEach((ring, i) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ring.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, ring.rx * R, ring.ry * R, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
        ctx.strokeStyle = front ? "rgba(196,181,253,.55)" : "rgba(167,139,250,.2)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        const a = t * ring.spd + i * 2;
        const sx = Math.cos(a) * ring.rx * R;
        const sy = Math.sin(a) * ring.ry * R;
        if ((sy > 0) === front) {
          const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 15);
          g.addColorStop(0, "rgba(255,255,255,.95)");
          g.addColorStop(0.3, "rgba(196,181,253,.8)");
          g.addColorStop(1, "rgba(139,92,246,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(sx, sy, 15, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
    };

    const frame = (now) => {
      const t = reduce ? 0 : (now - start) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.27;
      const glow = ctx.createRadialGradient(cx, cy, R * 0.3, cx, cy, R * 2.1);
      glow.addColorStop(0, "rgba(139,92,246,.38)");
      glow.addColorStop(0.5, "rgba(109,40,217,.13)");
      glow.addColorStop(1, "rgba(139,92,246,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      drawRings(cx, cy, R, t, false);
      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      body.addColorStop(0, "rgba(124,77,235,.62)");
      body.addColorStop(0.6, "rgba(44,20,100,.6)");
      body.addColorStop(1, "rgba(10,4,30,.92)");
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = body;
      ctx.fill();
      const ay = t * 0.28 + mouse.x * 0.7, ax = -0.32 + mouse.y * 0.4;
      const sa = Math.sin(ay), ca = Math.cos(ay), sb = Math.sin(ax), cb = Math.cos(ax);
      for (let i = 0; i < N; i += 1) {
        const p = base[i];
        const x = p[0] * ca + p[2] * sa;
        const z0 = -p[0] * sa + p[2] * ca;
        const y = p[1] * cb - z0 * sb;
        const z = p[1] * sb + z0 * cb;
        const k = 0.9 + ((z + 1) / 2) * 0.16;
        proj[i * 3] = cx + x * R * k;
        proj[i * 3 + 1] = cy + y * R * k;
        proj[i * 3 + 2] = z;
      }
      for (let pass = 0; pass < 3; pass += 1) {
        ctx.fillStyle = pass === 0 ? "#8b5cf6" : pass === 1 ? "#6d4fd6" : "#e4d8ff";
        for (let i = 0; i < N; i += 1) {
          const z = proj[i * 3 + 2];
          const land = base[i][3];
          if (pass === 0 && z < 0) { ctx.globalAlpha = 0.1; ctx.fillRect(proj[i * 3], proj[i * 3 + 1], 1.2, 1.2); }
          else if (pass === 1 && z >= 0 && !land) { ctx.globalAlpha = 0.15 + z * 0.5; const s = 1.1 + z * 0.6; ctx.fillRect(proj[i * 3] - s / 2, proj[i * 3 + 1] - s / 2, s, s); }
          else if (pass === 2 && z >= 0 && land) { ctx.globalAlpha = 0.25 + z * 0.75; const s = 1.5 + z * 1.2; ctx.fillRect(proj[i * 3] - s / 2, proj[i * 3 + 1] - s / 2, s, s); }
        }
      }
      ctx.globalAlpha = 1;
      const rim = ctx.createRadialGradient(cx, cy, R * 0.86, cx, cy, R * 1.06);
      rim.addColorStop(0, "rgba(167,139,250,0)");
      rim.addColorStop(0.8, "rgba(167,139,250,.28)");
      rim.addColorStop(1, "rgba(217,70,239,0)");
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.06, 0, Math.PI * 2);
      ctx.fill();
      drawRings(cx, cy, R, t, true);
      if (running && !reduce) raf = requestAnimationFrame(frame);
    };

    const play = () => { if (running) return; running = true; raf = requestAnimationFrame(frame); };
    const pause = () => { running = false; cancelAnimationFrame(raf); };
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onVisibility = () => (document.hidden ? pause() : play());

    resize();
    frame(performance.now());
    const io = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => (entry.isIntersecting && !reduce ? play() : pause())) : null;
    if (io) io.observe(canvas); else if (!reduce) play();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      pause();
      if (io) io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  return <canvas className="globe-canvas" ref={ref} />;
}

function useReveal(dep) {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    document.documentElement.classList.add("reveal-ready");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.setAttribute("data-in", ""); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

const tiltMove = (e) => {
  if (e.pointerType && e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  el.style.setProperty("--mx", `${x}px`);
  el.style.setProperty("--my", `${y}px`);
  el.style.setProperty("--rx", `${((y / r.height - 0.5) * -5).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((x / r.width - 0.5) * 5).toFixed(2)}deg`);
};
const tiltLeave = (e) => {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
};
const heroMove = (e) => {
  if (e.pointerType && e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--hx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
  e.currentTarget.style.setProperty("--hy", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
};

export default function App() {
  const [language, setLanguage] = useState("RU");
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const t = translations[language];

  const goTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
  }, [language]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        document.documentElement.style.setProperty("--progress", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useReveal(language);

  const marquee = [...t.services, ...t.services];

  return (
    <div className="site-shell">
      <div className="scroll-progress" aria-hidden="true" />
      <header className={`topbar ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <BrandMark />
          <span>Fix<span className="brand-accent">All</span></span>
        </a>
        <div className="topbar-right">
          <span className="topbar-caption">{t.tagline}</span>
          <button className={`menu-trigger ${menuOpen ? "is-open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            <span>{t.menu}</span><Icon name={menuOpen ? "close" : "menu"} size={21}/>
          </button>
        </div>
      </header>

      {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />}
      <aside className={`side-menu ${menuOpen ? "side-menu-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="side-menu-head" style={{ "--i": 0 }}>
          <div className="brand"><BrandMark/><span>Fix<span className="brand-accent">All</span></span></div>
          <button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><Icon name="close"/></button>
        </div>
        <div className="menu-intro" style={{ "--i": 1 }}><span className="eyebrow">FIXALL / NAVIGATION</span><h2>{t.menuTitle}</h2><p>{t.menuText}</p></div>
        <nav className="menu-links">
          {t.links.map((label, index) => {
            const ids = ["home", "about", "services", "process", "faq", "contact"];
            return <button key={index} style={{ "--i": index + 2 }} onClick={() => goTo(ids[index])}><span className="menu-index">0{index + 1}</span><span>{label}</span><Icon name="arrow" size={18}/></button>;
          })}
        </nav>
        <div className="language-area" style={{ "--i": 9 }}>
          <span className="eyebrow">LANGUAGE / ЯЗЫК</span>
          <div className="language-options">
            {["RU", "EN", "IT", "RO", "ES"].map((code) => <button key={code} className={language === code ? "language-active" : ""} onClick={() => setLanguage(code)}>{code}</button>)}
          </div>
        </div>
        <button className="button button-primary menu-cta" style={{ "--i": 10 }} onClick={() => goTo("contact")}>{t.primary}<Icon name="arrow" size={18}/></button>
        <div className="menu-footer" style={{ "--i": 11 }}>FIXALL <span>·</span> DIGITAL TASKS, DONE RIGHT</div>
      </aside>

      <main>
        <section className="hero" id="home" onPointerMove={heroMove}>
          <div className="hero-grid" />
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          {STARS.map((s, i) => <span className="star" key={i} style={{ "--x": s.x, "--y": s.y, "--s": s.s, "--d": s.d }} />)}
          <div className="hero-content">
            <div className="hero-pill" style={{ "--i": 0 }}><span className="pill-dot"/><Icon name="spark" size={15}/>{t.tagline}</div>
            <p className="hero-kicker" style={{ "--i": 1 }}>DIGITAL SERVICES / WORLDWIDE</p>
            <h1>{t.slogan.map((word, i) => <span className={`line ${i % 2 === 0 ? "grad" : ""}`} key={i}><span style={{ "--i": i }}>{word}</span></span>)}</h1>
            <p className="hero-lead" style={{ "--i": 4 }}>{t.title}</p>
            <p className="hero-description" style={{ "--i": 5 }}>{t.subtitle}</p>
            <div className="hero-actions" style={{ "--i": 6 }}>
              <button className="button button-primary" onClick={() => goTo("contact")}>{t.primary}<Icon name="arrow" size={19}/></button>
              <button className="button button-secondary" onClick={() => goTo("services")}>{t.secondary}</button>
            </div>
            <div className="hero-meta" style={{ "--i": 7 }}><span><i/> {t.heroMeta}</span><span className="meta-divider"/><span>RU · EN · IT · RO · ES</span></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <Globe />
            <div className="hero-chip chip-a"><i/>{t.services[0][0]}</div>
            <div className="hero-chip chip-b"><i/>{t.services[2][0]}</div>
            <div className="hero-chip chip-c"><i/>{t.services[4][0]}</div>
          </div>
          <div className="scroll-hint" aria-hidden="true" />
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marquee, ...marquee].map(([title], i) => <span key={i}>{title}</span>)}
          </div>
        </div>

        <section className="section services-section" id="services">
          <div className="section-heading" data-reveal><div><span className="eyebrow">WHAT WE DO</span><h2>{t.servicesTitle}</h2></div><p>{t.servicesLead}</p></div>
          <div className="services-grid">
            {t.services.map(([title, description], index) => <article className="service-card" key={index} data-reveal style={{ "--d": `${index * 90}ms` }} onPointerMove={tiltMove} onPointerLeave={tiltLeave}>
              <div className="service-card-top"><span className="service-icon"><Icon name={serviceIcons[index]} size={24}/></span><span className="service-number">0{index + 1}</span></div>
              <h3>{title}</h3><p>{description}</p><button className="text-link" onClick={() => goTo("contact")}>{t.primary}<Icon name="arrow" size={16}/></button>
            </article>)}
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="section-heading" data-reveal><div><span className="eyebrow">HOW IT WORKS</span><h2>{t.processTitle}</h2></div></div>
          <div className="steps-grid">{t.steps.map(([number, title, description], index) => <article className="step-card" key={number} data-reveal style={{ "--d": `${index * 160}ms`, "--i": index }}><span className="step-number">{number}</span><div className="step-line"/><h3>{title}</h3><p>{description}</p></article>)}</div>
        </section>

        <section className="about-section" id="about">
          <div className="about-mark" data-reveal><BrandMark/><span>FIXALL / ABOUT</span></div>
          <div className="about-copy" data-reveal style={{ "--d": "120ms" }}><span className="eyebrow">A PRACTICAL PARTNER</span><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><div className="about-note"><Icon name="check" size={19}/><span>{t.aboutNote}</span></div></div>
          <div className="about-side" aria-hidden="true">{"FIXALL".split("").map((letter, i) => <span key={i} style={{ "--i": i }}>{letter}</span>)}</div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="section-heading" data-reveal><div><span className="eyebrow">NEED TO KNOW</span><h2>{t.faqTitle}</h2></div></div>
          <div className="faq-list">{t.faqs.map(([question, answer], index) => <div className={`faq-item ${faqOpen === index ? "faq-item-open" : ""}`} key={index} data-reveal style={{ "--d": `${index * 80}ms` }}>
            <button onClick={() => setFaqOpen(faqOpen === index ? -1 : index)} aria-expanded={faqOpen === index}><span>{question}</span><span className="faq-toggle">+</span></button>
            <div className="faq-answer"><div><p>{answer}</p></div></div>
          </div>)}</div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy" data-reveal="left"><span className="eyebrow">LET'S START</span><h2>{t.contactTitle}</h2><p>{t.contactText}</p><div className="contact-decoration"><BrandMark/><span>FIXALL / YOUR TASK, OUR NEXT PROJECT</span></div></div>
          <LeadForm t={t} language={language} />
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><BrandMark/><span>Fix<span className="brand-accent">All</span></span></a><p>{t.footer}</p><span className="footer-copy">© {new Date().getFullYear()} FIXALL</span></footer>
    </div>
  );
}
