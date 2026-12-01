import { useEffect, useState } from "react";
import "./App.css";

const translations = {
  RU: {
    heroMeta:"Работаем с запросами из разных стран", category:"Что нужно сделать", choose:"Выберите категорию",
    cats:["Сайт","Дизайн / логотип","Боты / автоматизация","Тексты / переводы","Маркетинг / реклама","Помощь бизнесу","Другая задача"],
    phTask:"Что нужно сделать, для кого и к какому сроку", error:"Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.",
    tagline:"Решаем любые онлайн-задачи", title:"Ваш надёжный партнёр для любых задач",
    subtitle:"Сайты, дизайн, боты, тексты, переводы, маркетинг и помощь бизнесу — в одном месте.",
    primary:"Оставить заявку", secondary:"Посмотреть услуги", menu:"МЕНЮ", closeMenu:"Закрыть меню", openMenu:"Открыть меню",
    links:["Главная","О FixAll","Услуги","Как мы работаем","Частые вопросы","Контакты"],
    menuTitle:"Чем мы можем помочь?",menuText:"Выберите раздел или расскажите нам о своей задаче.",
    navEyebrow:"FIXALL / НАВИГАЦИЯ", languageLabel:"ЯЗЫК", menuFooter:"ЦИФРОВЫЕ ЗАДАЧИ — С РЕЗУЛЬТАТОМ",
    kicker:"ЦИФРОВЫЕ УСЛУГИ / ПО ВСЕМУ МИРУ", artLabel:"ОДНА ЗАДАЧА. ПОДХОДЯЩЕЕ РЕШЕНИЕ.", heroBottom:"ОТ ИДЕИ ДО РЕЗУЛЬТАТА",
    servicesEyebrow:"ЧТО МЫ ДЕЛАЕМ",servicesTitle:"Чем занимается FixAll",servicesLead:"Подключаем подходящих специалистов и помогаем довести задачу до результата.",
    services:[["Сайты и веб-разработка","Сайты компаний, лендинги, интернет-проекты и доработки."],["Дизайн и визуал","Логотипы, фирменный стиль, баннеры и материалы для бизнеса."],["Боты и автоматизация","Telegram-боты, формы, интеграции и автоматизация процессов."],["Тексты и переводы","Тексты для сайтов, описания, редактура и переводы."],["Маркетинг и продвижение","Идеи продвижения, контент, реклама и работа с присутствием онлайн."],["Помощь бизнесу","Подготовка запуска, документы и организационные задачи."]],
    processEyebrow:"КАК ЭТО РАБОТАЕТ",processTitle:"Понятный процесс — от задачи до результата",
    steps:[["01","Расскажите о задаче","Опишите, что нужно сделать и какой результат вы ожидаете."],["02","Получите оценку","Мы уточним детали, сроки, стоимость и подходящий формат работы."],["03","Подтвердите заказ","После согласования условий мы приступим к выполнению."],["04","Получите результат","Передадим готовую работу и согласуем необходимые правки."]],
    aboutEyebrow:"ПРАКТИЧНЫЙ ПАРТНЁР",aboutLabel:"FIXALL / О ПРОЕКТЕ",aboutTitle:"О FixAll",
    aboutText:"FixAll — сервис для людей и компаний, которым нужна практическая помощь с цифровыми и организационными задачами. Мы принимаем запрос, оцениваем его и подбираем подходящий способ выполнения.",
    aboutNote:"Каждая задача оценивается отдельно. Сроки и стоимость подтверждаются до начала работы.",
    faqEyebrow:"ВАЖНО ЗНАТЬ",faqTitle:"Частые вопросы",
    faqs:[["С какими задачами можно обратиться?","Сайт, дизайн, бот, текст, перевод, маркетинг или другая задача — отправьте описание, и мы оценим, сможем ли помочь."],["Сколько стоит работа?","Стоимость зависит от объёма и сложности. Сначала мы уточняем задачу и сообщаем цену до начала выполнения."],["Когда будет готов результат?","Срок зависит от задачи. Мы согласуем его с вами до подтверждения заказа."],["Можно ли обратиться на другом языке?","Да. Вы можете отправить запрос на удобном языке."]],
    contactEyebrow:"НАЧНЁМ?",contactLabel:"FIXALL / ВАША ЗАДАЧА — НАШ СЛЕДУЮЩИЙ ПРОЕКТ",
    contactTitle:"Расскажите, что нужно сделать",contactText:"Опишите задачу — мы свяжемся с вами, уточним детали и подготовим предложение.",
    name:"Ваше имя",email:"Email или Telegram",task:"Кратко опишите задачу (необязательно)",send:"Отправить заявку",
    contactPlaceholder:"email · Telegram · WhatsApp",sending:"Отправляем…",sent:"Спасибо! Заявка отправлена. Мы свяжемся с вами, уточним детали и согласуем стоимость и сроки.",
    footer:"Решаем задачи. Помогаем двигаться дальше.",categoryPrefix:"Категория",languagePrefix:"Язык сайта",noDescription:"описание не указано"
  },
  EN: {
    heroMeta:"We handle requests from different countries",category:"What do you need",choose:"Choose a category",
    cats:["Website","Design / logo","Bots / automation","Content / translation","Marketing / advertising","Business support","Other task"],
    phTask:"What you need, for whom and by when",error:"Could not send your request. Check your connection and try again.",
    tagline:"We solve online tasks",title:"Your reliable partner for every task",
    subtitle:"Websites, design, bots, content, translations, marketing and business support — all in one place.",
    primary:"Send a request",secondary:"Explore services",menu:"MENU",closeMenu:"Close menu",openMenu:"Open menu",
    links:["Home","About FixAll","Services","How it works","FAQ","Contact"],menuTitle:"How can we help?",menuText:"Choose a section or tell us what you need.",
    navEyebrow:"FIXALL / NAVIGATION",languageLabel:"LANGUAGE",menuFooter:"DIGITAL TASKS — DONE RIGHT",
    kicker:"DIGITAL SERVICES / WORLDWIDE",artLabel:"ONE REQUEST. THE RIGHT SOLUTION.",heroBottom:"FROM IDEA TO DONE",
    servicesEyebrow:"WHAT WE DO",servicesTitle:"What FixAll does",servicesLead:"We match your task with a suitable specialist and help move it towards a result.",
    services:[["Websites & development","Business websites, landing pages and web projects."],["Design & visuals","Logos, brand identity, banners and business materials."],["Bots & automation","Telegram bots, forms, integrations and workflow automation."],["Content & translation","Website copy, descriptions, editing and translations."],["Marketing & growth","Promotion ideas, content, advertising and online presence."],["Business support","Launch preparation, documents and operational tasks."]],
    processEyebrow:"HOW IT WORKS",processTitle:"A clear process, from request to result",
    steps:[["01","Tell us about your task","Describe what you need and the result you expect."],["02","Get an estimate","We clarify the scope, timeline, price and best approach."],["03","Confirm the order","Once the details are agreed, work can begin."],["04","Receive the result","We deliver the work and discuss any necessary revisions."]],
    aboutEyebrow:"A PRACTICAL PARTNER",aboutLabel:"FIXALL / ABOUT",aboutTitle:"About FixAll",
    aboutText:"FixAll helps individuals and businesses with practical digital and operational tasks. We review each request, estimate it and find an appropriate way to get it done.",
    aboutNote:"Every task is assessed individually. Price and timeline are confirmed before work starts.",
    faqEyebrow:"NEED TO KNOW",faqTitle:"Frequently asked questions",
    faqs:[["What can I ask FixAll to do?","Websites, design, bots, content, translations, marketing or another task — send us a description and we will assess it."],["How much does it cost?","The price depends on scope and complexity. We provide an estimate before work begins."],["How long will it take?","Timing depends on the task and is agreed before the order is confirmed."],["Can I contact you in another language?","Yes. Send your request in the language you are comfortable with."]],
    contactEyebrow:"LET'S START",contactLabel:"FIXALL / YOUR TASK, OUR NEXT PROJECT",contactTitle:"Tell us what you need",
    contactText:"Describe your task. We will get in touch, clarify the details and prepare an offer.",
    name:"Your name",email:"Email or Telegram",task:"Briefly describe your task (optional)",send:"Send request",
    contactPlaceholder:"email · Telegram · WhatsApp",sending:"Sending…",sent:"Thank you! Your request has been sent. We will contact you, clarify the details and agree on price and timeline.",
    footer:"Solving tasks. Helping you move forward.",categoryPrefix:"Category",languagePrefix:"Website language",noDescription:"no description provided"
  },
  IT: {
    heroMeta:"Gestiamo richieste da diversi Paesi",category:"Di cosa hai bisogno",choose:"Scegli una categoria",
    cats:["Sito web","Design / logo","Bot / automazione","Testi / traduzioni","Marketing / pubblicità","Supporto alle attività","Altra richiesta"],
    phTask:"Cosa ti serve, per chi e entro quando",error:"Invio non riuscito. Controlla la connessione e riprova.",
    tagline:"Risolviamo attività online",title:"Il tuo partner affidabile per ogni progetto",
    subtitle:"Siti web, design, bot, testi, traduzioni, marketing e supporto alle attività — in un unico posto.",
    primary:"Invia una richiesta",secondary:"Scopri i servizi",menu:"MENU",closeMenu:"Chiudi menu",openMenu:"Apri menu",
    links:["Home","Chi è FixAll","Servizi","Come funziona","FAQ","Contatti"],menuTitle:"Come possiamo aiutarti?",menuText:"Scegli una sezione o raccontaci la tua esigenza.",
    navEyebrow:"FIXALL / NAVIGAZIONE",languageLabel:"LINGUA",menuFooter:"ATTIVITÀ DIGITALI, RISULTATI CONCRETI",
    kicker:"SERVIZI DIGITALI / IN TUTTO IL MONDO",artLabel:"UNA RICHIESTA. LA SOLUZIONE GIUSTA.",heroBottom:"DALL'IDEA AL RISULTATO",
    servicesEyebrow:"COSA FACCIAMO",servicesTitle:"Di cosa si occupa FixAll",servicesLead:"Individuiamo il professionista adatto e ti aiutiamo a raggiungere il risultato.",
    services:[["Siti web e sviluppo","Siti aziendali, landing page e progetti web."],["Design e grafica","Loghi, identità visiva, banner e materiali aziendali."],["Bot e automazione","Bot Telegram, moduli, integrazioni e automazioni."],["Testi e traduzioni","Testi per siti, descrizioni, revisione e traduzioni."],["Marketing e promozione","Strategie, contenuti, pubblicità e presenza online."],["Supporto alle attività","Preparazione al lancio, documenti e attività organizzative."]],
    processEyebrow:"COME FUNZIONA",processTitle:"Un processo semplice, dalla richiesta al risultato",
    steps:[["01","Raccontaci la tua esigenza","Descrivi cosa serve e quale risultato desideri."],["02","Ricevi una valutazione","Definiamo dettagli, tempi, prezzo e modalità."],["03","Conferma l'ordine","Dopo aver concordato tutto, iniziamo il lavoro."],["04","Ricevi il risultato","Consegniamo il lavoro e concordiamo eventuali modifiche."]],
    aboutEyebrow:"UN PARTNER CONCRETO",aboutLabel:"FIXALL / CHI SIAMO",aboutTitle:"Chi è FixAll",
    aboutText:"FixAll aiuta privati e aziende con attività digitali e organizzative. Esaminiamo ogni richiesta e individuiamo il modo più adatto per realizzarla.",
    aboutNote:"Ogni richiesta viene valutata singolarmente. Prezzo e tempi sono confermati prima dell'inizio.",
    faqEyebrow:"DA SAPERE",faqTitle:"Domande frequenti",
    faqs:[["Per quali attività posso contattarvi?","Siti web, design, bot, testi, traduzioni, marketing o altro: inviaci una descrizione."],["Quanto costa?","Il prezzo dipende dall'attività. Forniamo una stima prima di iniziare."],["Quanto tempo serve?","I tempi dipendono dal progetto e vengono concordati in anticipo."],["Posso scrivervi in un'altra lingua?","Sì, puoi inviare la richiesta nella lingua che preferisci."]],
    contactEyebrow:"INIZIAMO?",contactLabel:"FIXALL / LA TUA ESIGENZA, IL NOSTRO PROSSIMO PROGETTO",
    contactTitle:"Raccontaci cosa ti serve",contactText:"Descrivi la tua richiesta: ti contatteremo per chiarire i dettagli e preparare una proposta.",
    name:"Il tuo nome",email:"Email o Telegram",task:"Descrivi brevemente la richiesta (facoltativo)",send:"Invia richiesta",
    contactPlaceholder:"email · Telegram · WhatsApp",sending:"Invio in corso…",sent:"Grazie! Richiesta inviata. Ti contatteremo per chiarire i dettagli e concordare prezzo e tempi.",
    footer:"Risolviamo problemi. Ti aiutiamo ad andare avanti.",categoryPrefix:"Categoria",languagePrefix:"Lingua del sito",noDescription:"descrizione non fornita"
  },
  RO: {
    heroMeta:"Primim cereri din diferite țări",category:"De ce ai nevoie",choose:"Alege o categorie",
    cats:["Site web","Design / logo","Boți / automatizare","Texte / traduceri","Marketing / publicitate","Sprijin pentru afaceri","Altă sarcină"],
    phTask:"Ce ai nevoie, pentru cine și până când",error:"Cererea nu a putut fi trimisă. Verifică conexiunea și încearcă din nou.",
    tagline:"Rezolvăm sarcini online",title:"Partenerul tău de încredere pentru orice sarcină",
    subtitle:"Site-uri, design, boți, texte, traduceri, marketing și sprijin pentru afaceri — într-un singur loc.",
    primary:"Trimite o cerere",secondary:"Vezi serviciile",menu:"MENIU",closeMenu:"Închide meniul",openMenu:"Deschide meniul",
    links:["Acasă","Despre FixAll","Servicii","Cum lucrăm","Întrebări","Contact"],menuTitle:"Cu ce te putem ajuta?",menuText:"Alege o secțiune sau spune-ne de ce ai nevoie.",
    navEyebrow:"FIXALL / NAVIGARE",languageLabel:"LIMBĂ",menuFooter:"SARCINI DIGITALE, REZULTATE CONCRETE",
    kicker:"SERVICII DIGITALE / ÎN TOATĂ LUMEA",artLabel:"O CERERE. SOLUȚIA POTRIVITĂ.",heroBottom:"DE LA IDEE LA REZULTAT",
    servicesEyebrow:"CE FACEM",servicesTitle:"Ce face FixAll",servicesLead:"Identificăm specialistul potrivit și te ajutăm să ajungi la rezultat.",
    services:[["Site-uri și dezvoltare","Site-uri pentru companii, pagini de prezentare și proiecte web."],["Design și identitate","Logo-uri, identitate vizuală, bannere și materiale."],["Boți și automatizare","Boți Telegram, formulare, integrări și automatizări."],["Texte și traduceri","Texte pentru site-uri, descrieri, editare și traduceri."],["Marketing și promovare","Idei de promovare, conținut, publicitate și prezență online."],["Sprijin pentru afaceri","Pregătirea lansării, documente și sarcini organizatorice."]],
    processEyebrow:"CUM FUNCȚIONEAZĂ",processTitle:"Un proces clar, de la cerere la rezultat",
    steps:[["01","Spune-ne despre sarcină","Descrie ce ai nevoie și ce rezultat aștepți."],["02","Primești o estimare","Clarificăm detaliile, termenul, prețul și abordarea."],["03","Confirmi comanda","După ce stabilim condițiile, începem lucrul."],["04","Primești rezultatul","Predăm lucrarea și discutăm eventualele modificări."]],
    aboutEyebrow:"UN PARTENER PRACTIC",aboutLabel:"FIXALL / DESPRE NOI",aboutTitle:"Despre FixAll",
    aboutText:"FixAll ajută persoanele și companiile cu sarcini digitale și organizatorice. Analizăm fiecare cerere și alegem o metodă potrivită de realizare.",
    aboutNote:"Fiecare sarcină este evaluată individual. Prețul și termenul sunt confirmate înainte de începere.",
    faqEyebrow:"INFORMAȚII UTILE",faqTitle:"Întrebări frecvente",
    faqs:[["Cu ce solicitări vă pot contacta?","Site-uri, design, boți, texte, traduceri, marketing sau alte sarcini."],["Cât costă?","Prețul depinde de volum și complexitate. Îți comunicăm estimarea înainte de începere."],["Cât durează?","Termenul depinde de sarcină și este stabilit în prealabil."],["Pot scrie în altă limbă?","Da. Trimite cererea în limba preferată."]],
    contactEyebrow:"SĂ ÎNCEPEM?",contactLabel:"FIXALL / CEREREA TA, URMĂTORUL NOSTRU PROIECT",
    contactTitle:"Spune-ne de ce ai nevoie",contactText:"Descrie sarcina. Te vom contacta pentru detalii și o ofertă.",
    name:"Numele tău",email:"Email sau Telegram",task:"Descrie pe scurt sarcina (opțional)",send:"Trimite cererea",
    contactPlaceholder:"email · Telegram · WhatsApp",sending:"Se trimite…",sent:"Mulțumim! Cererea a fost trimisă. Te vom contacta pentru detalii și pentru a stabili prețul și termenul.",
    footer:"Rezolvăm sarcini. Te ajutăm să mergi mai departe.",categoryPrefix:"Categorie",languagePrefix:"Limba site-ului",noDescription:"descriere necompletată"
  },
  ES: {
    heroMeta:"Atendemos solicitudes de distintos países",category:"Qué necesitas",choose:"Elige una categoría",
    cats:["Sitio web","Diseño / logotipo","Bots / automatización","Textos / traducciones","Marketing / publicidad","Apoyo empresarial","Otra tarea"],
    phTask:"Qué necesitas, para quién y para cuándo",error:"No se pudo enviar la solicitud. Comprueba la conexión e inténtalo de nuevo.",
    tagline:"Resolvemos tareas online",title:"Tu socio de confianza para cualquier tarea",
    subtitle:"Webs, diseño, bots, textos, traducciones, marketing y apoyo empresarial — todo en un solo lugar.",
    primary:"Enviar solicitud",secondary:"Ver servicios",menu:"MENÚ",closeMenu:"Cerrar menú",openMenu:"Abrir menú",
    links:["Inicio","Sobre FixAll","Servicios","Cómo trabajamos","Preguntas","Contacto"],menuTitle:"¿Cómo podemos ayudarte?",menuText:"Elige una sección o cuéntanos qué necesitas.",
    navEyebrow:"FIXALL / NAVEGACIÓN",languageLabel:"IDIOMA",menuFooter:"TAREAS DIGITALES, RESULTADOS REALES",
    kicker:"SERVICIOS DIGITALES / EN TODO EL MUNDO",artLabel:"UNA SOLICITUD. LA SOLUCIÓN ADECUADA.",heroBottom:"DE LA IDEA AL RESULTADO",
    servicesEyebrow:"QUÉ HACEMOS",servicesTitle:"Qué hace FixAll",servicesLead:"Buscamos al especialista adecuado y te ayudamos a alcanzar el resultado.",
    services:[["Web y desarrollo","Webs para empresas, páginas de aterrizaje y proyectos digitales."],["Diseño e identidad","Logotipos, identidad visual, banners y materiales."],["Bots y automatización","Bots de Telegram, formularios, integraciones y automatizaciones."],["Textos y traducciones","Textos web, descripciones, edición y traducciones."],["Marketing y promoción","Ideas de promoción, contenido, publicidad y presencia online."],["Apoyo empresarial","Preparación de lanzamientos, documentos y tareas organizativas."]],
    processEyebrow:"CÓMO FUNCIONA",processTitle:"Un proceso claro, de la solicitud al resultado",
    steps:[["01","Cuéntanos tu tarea","Describe qué necesitas y qué resultado esperas."],["02","Recibe una estimación","Aclaramos el alcance, el plazo, el precio y el enfoque."],["03","Confirma el pedido","Cuando acordemos los detalles, comenzaremos."],["04","Recibe el resultado","Entregamos el trabajo y acordamos los cambios necesarios."]],
    aboutEyebrow:"UN SOCIO PRÁCTICO",aboutLabel:"FIXALL / SOBRE NOSOTROS",aboutTitle:"Sobre FixAll",
    aboutText:"FixAll ayuda a particulares y empresas con tareas digitales y organizativas. Revisamos cada solicitud y buscamos la forma adecuada de realizarla.",
    aboutNote:"Cada tarea se evalúa individualmente. El precio y el plazo se confirman antes de empezar.",
    faqEyebrow:"INFORMACIÓN ÚTIL",faqTitle:"Preguntas frecuentes",
    faqs:[["¿Qué tareas puedo solicitar?","Webs, diseño, bots, textos, traducciones, marketing u otra tarea. Envíanos una descripción."],["¿Cuánto cuesta?","El precio depende del alcance y la complejidad. Te damos una estimación antes de empezar."],["¿Cuánto tardará?","El plazo depende de la tarea y se acuerda antes de confirmar el pedido."],["¿Puedo escribir en otro idioma?","Sí. Puedes enviar tu solicitud en el idioma que prefieras."]],
    contactEyebrow:"¿EMPEZAMOS?",contactLabel:"FIXALL / TU TAREA, NUESTRO PRÓXIMO PROYECTO",
    contactTitle:"Cuéntanos qué necesitas",contactText:"Describe tu tarea. Nos pondremos en contacto para aclarar los detalles y preparar una propuesta.",
    name:"Tu nombre",email:"Email o Telegram",task:"Describe brevemente tu tarea (opcional)",send:"Enviar solicitud",
    contactPlaceholder:"email · Telegram · WhatsApp",sending:"Enviando…",sent:"¡Gracias! Solicitud enviada. Nos pondremos en contacto contigo para aclarar los detalles y acordar el precio y el plazo.",
    footer:"Resolvemos tareas. Te ayudamos a avanzar.",categoryPrefix:"Categoría",languagePrefix:"Idioma del sitio",noDescription:"sin descripción"
  }
};

const serviceIcons = ["globe", "pen", "bot", "languages", "chart", "briefcase"];
const iconPaths = {
  globe:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
  pen:<><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"/><path d="m14.5 7.5 3 3"/></>,
  bot:<><rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 3v4M8 12h.01M16 12h.01M9 16h6"/></>,
  languages:<><path d="m4 5 7 0M7.5 3v2c0 5-2 8-5 10M4 9c1 2 3 4 5 5M13 20l5-12 5 12M15 16h6"/></>,
  chart:<><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-7"/></>,
  briefcase:<><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
  arrow:<><path d="M5 12h14M13 6l6 6-6 6"/></>,
  close:<><path d="m6 6 12 12M18 6 6 18"/></>,
  menu:<><path d="M4 7h16M4 12h16M4 17h16"/></>,
  check:<><path d="m5 12 4 4L19 6"/></>,
  spark:<><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></>
};
function Icon({name,size=22}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name] || iconPaths.spark}</svg>;
}
function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 44 44" fill="none"><path d="M11 22 22 11l11 11-11 11L11 22Z" stroke="currentColor" strokeWidth="2.6"/><path d="M22 11v22M11 22h22" stroke="currentColor" strokeWidth="2.2" opacity=".8"/><circle cx="22" cy="22" r="4.3" fill="currentColor"/></svg></span>;
}
const CATEGORY_RU = ["Сайт","Дизайн / логотип","Боты / автоматизация","Тексты / переводы","Маркетинг / реклама","Помощь бизнесу","Другая задача"];
const selectStyle = {width:"100%",border:"1px solid rgba(145,176,220,.22)",borderRadius:10,outline:"none",background:"#0a1527 url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' fill='none' stroke='%2370bdff' stroke-width='2'/></svg>\") no-repeat right 15px center",color:"#f4f7ff",padding:"14px 40px 14px 15px",fontSize:16,appearance:"none",WebkitAppearance:"none"};

function LeadForm({t,language}) {
  const [status,setStatus] = useState("idle");
  const submitLead = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const category = CATEGORY_RU[Number(data.get("category"))] || CATEGORY_RU[CATEGORY_RU.length-1];
    const description = String(data.get("task") || "").trim();
    setStatus("sending");
    try {
      const response = await fetch("https://fixall-leads.fixall.workers.dev/lead",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          name:data.get("name"),contact:data.get("contact"),
          message:`${t.categoryPrefix}: ${category} · ${t.languagePrefix}: ${language}\n\n${description || t.noDescription}`,
          website:data.get("website")
        })
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error("send failed");
      form.reset();setStatus("sent");
    } catch {setStatus("error");}
  };
  return <form className="contact-form" onSubmit={submitLead}>
    <label>{t.category}
      <select required name="category" defaultValue="" style={selectStyle}>
        <option value="" disabled>{t.choose}</option>
        {t.cats.map((label,index)=><option key={index} value={index} style={{background:"#0a1527",color:"#f4f7ff"}}>{label}</option>)}
      </select>
    </label>
    <label>{t.name}<input required name="name" maxLength="100" autoComplete="name"/></label>
    <label>{t.email}<input required name="contact" maxLength="150" placeholder={t.contactPlaceholder}/></label>
    <label>{t.task}<textarea name="task" rows="4" maxLength="2800" placeholder={t.phTask}/></label>
    <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{position:"absolute",left:"-9999px",opacity:0}}/>
    <button className="button button-primary" type="submit" disabled={status==="sending"}>{status==="sending"?t.sending:t.send}<Icon name="arrow" size={19}/></button>
    {status==="sent" && <p className="form-message" role="status">{t.sent}</p>}
    {status==="error" && <p className="form-message" role="alert" style={{color:"#ff9a9a"}}>{t.error}</p>}
  </form>;
}

export default function App() {
  const [language,setLanguage] = useState(()=>{
    try {const saved=localStorage.getItem("fixall-language");return translations[saved]?saved:"RU";} catch {return "RU";}
  });
  const [menuOpen,setMenuOpen] = useState(false);
  const [faqOpen,setFaqOpen] = useState(0);
  const t = translations[language] || translations.RU;
  const goTo = (id) => {setMenuOpen(false);document.getElementById(id)?.scrollIntoView({behavior:"smooth"});};
  useEffect(()=>{
    document.documentElement.lang=language.toLowerCase();
    try {localStorage.setItem("fixall-language",language);} catch {}
  },[language]);
  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home" onClick={()=>setMenuOpen(false)}><BrandMark/><span>Fix<span className="brand-accent">All</span></span></a>
      <div className="topbar-right"><span className="topbar-caption">{t.tagline}</span>
        <label className="topbar-language" aria-label={t.languageLabel} style={{display:"flex",alignItems:"center",gap:7,border:"1px solid rgba(145,176,220,.25)",borderRadius:9,padding:"7px 10px",background:"rgba(10,21,39,.72)",color:"#f4f7ff"}}>
          <span className="topbar-language-label" style={{fontSize:10,letterSpacing:".12em",opacity:.72}}>{t.languageLabel}</span>
          <select value={language} onChange={(event)=>setLanguage(event.target.value)} aria-label={t.languageLabel} style={{background:"transparent",color:"inherit",border:0,outline:0,fontWeight:700,fontSize:13,cursor:"pointer"}}>
            <option value="RU" style={{background:"#0a1527"}}>RU</option><option value="EN" style={{background:"#0a1527"}}>EN</option><option value="IT" style={{background:"#0a1527"}}>IT</option><option value="RO" style={{background:"#0a1527"}}>RO</option><option value="ES" style={{background:"#0a1527"}}>ES</option>
          </select>
        </label>
        {/* language selection is also available in the navigation panel */}
        <span style={{display:"none"}}>{t.languageLabel}</span>
        <button className={`menu-trigger ${menuOpen?"is-open":""}`} onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?t.closeMenu:t.openMenu} aria-expanded={menuOpen}><span>{t.menu}</span><Icon name={menuOpen?"close":"menu"} size={21}/></button>
      </div>
            <option value="RU">RU</option><option value="EN">EN</option><option value="IT">IT</option><option value="RO">RO</option><option value="ES">ES</option>
          </select>
        </label>
        <button className={`menu-trigger ${menuOpen?"is-open":""}`} onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?t.closeMenu:t.openMenu} aria-expanded={menuOpen}><span>{t.menu}</span><Icon name={menuOpen?"close":"menu"} size={21}/></button>
      </div>
    </header>
    {menuOpen && <div className="menu-backdrop" onClick={()=>setMenuOpen(false)}/>}
    <aside className={`side-menu ${menuOpen?"side-menu-open":""}`} aria-hidden={!menuOpen}>
      <div className="side-menu-head"><div className="brand"><BrandMark/><span>Fix<span className="brand-accent">All</span></span></div><button className="icon-button" onClick={()=>setMenuOpen(false)} aria-label={t.closeMenu}><Icon name="close"/></button></div>
      <div className="menu-intro"><span className="eyebrow">{t.navEyebrow}</span><h2>{t.menuTitle}</h2><p>{t.menuText}</p></div>
      <nav className="menu-links">{t.links.map((label,index)=>{const ids=["home","about","services","process","faq","contact"];return <button key={label} onClick={()=>goTo(ids[index])}><span className="menu-index">0{index+1}</span><span>{label}</span><Icon name="arrow" size={18}/></button>;})}</nav>
      <div className="language-area"><span className="eyebrow">{t.languageLabel}</span><div className="language-options">{["RU","EN","IT","RO","ES"].map(code=><button key={code} className={language===code?"language-active":""} aria-pressed={language===code} onClick={()=>setLanguage(code)}>{code}</button>)}</div></div>
      <button className="button button-primary menu-cta" onClick={()=>goTo("contact")}>{t.primary}<Icon name="arrow" size={18}/></button>
      <div className="menu-footer">FIXALL <span>·</span> {t.menuFooter}</div>
    </aside>
    <main>
      <section className="hero" id="home">
        <div className="hero-grid"/><div className="hero-glow hero-glow-one"/><div className="hero-glow hero-glow-two"/>
        <div className="hero-content">
          <div className="hero-pill"><span className="pill-dot"/><Icon name="spark" size={15}/>{t.tagline}</div>
          <p className="hero-kicker">{t.kicker}</p>
          <h1>{t.title}</h1><p className="hero-description">{t.subtitle}</p>
          <div className="hero-actions"><button className="button button-primary" onClick={()=>goTo("contact")}>{t.primary}<Icon name="arrow" size={19}/></button><button className="button button-secondary" onClick={()=>goTo("services")}>{t.secondary}</button></div>
          <div className="hero-meta"><span><i/> {t.heroMeta}</span><span className="meta-divider"/><span>RU · EN · IT · RO · ES</span></div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/><div className="core"><div className="core-inner"/><div className="core-cross"/></div><span className="art-node node-a"/><span className="art-node node-b"/><span className="art-node node-c"/><div className="art-label"><span className="art-label-dot"/> {t.artLabel}</div></div>
        <div className="hero-bottom-line"><span>01 / 04</span><span>{t.heroBottom}</span></div>
      </section>
      <section className="section services-section" id="services">
        <div className="section-heading"><div><span className="eyebrow">{t.servicesEyebrow}</span><h2>{t.servicesTitle}</h2></div><p>{t.servicesLead}</p></div>
        <div className="services-grid">{t.services.map(([title,description],index)=><article className="service-card" key={title}><div className="service-card-top"><span className="service-icon"><Icon name={serviceIcons[index]} size={23}/></span><span className="service-number">0{index+1}</span></div><h3>{title}</h3><p>{description}</p><button className="text-link" onClick={()=>goTo("contact")}>{t.primary}<Icon name="arrow" size={16}/></button></article>)}</div>
      </section>
      <section className="section process-section" id="process"><div className="section-heading"><div><span className="eyebrow">{t.processEyebrow}</span><h2>{t.processTitle}</h2></div></div><div className="steps-grid">{t.steps.map(([number,title,description])=><article className="step-card" key={number}><span className="step-number">{number}</span><div className="step-line"/><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="about-section" id="about"><div className="about-mark"><BrandMark/><span>{t.aboutLabel}</span></div><div className="about-copy"><span className="eyebrow">{t.aboutEyebrow}</span><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><div className="about-note"><Icon name="check" size={19}/><span>{t.aboutNote}</span></div></div><div className="about-side"><span>F</span><span>I</span><span>X</span><span>A</span><span>L</span><span>L</span></div></section>
      <section className="section faq-section" id="faq"><div className="section-heading"><div><span className="eyebrow">{t.faqEyebrow}</span><h2>{t.faqTitle}</h2></div></div><div className="faq-list">{t.faqs.map(([question,answer],index)=><div className={`faq-item ${faqOpen===index?"faq-item-open":""}`} key={question}><button onClick={()=>setFaqOpen(faqOpen===index?-1:index)}><span>{question}</span><span className="faq-toggle">{faqOpen===index?"−":"+"}</span></button>{faqOpen===index && <p>{answer}</p>}</div>)}</div></section>
      <section className="contact-section" id="contact"><div className="contact-copy"><span className="eyebrow">{t.contactEyebrow}</span><h2>{t.contactTitle}</h2><p>{t.contactText}</p><div className="contact-decoration"><BrandMark/><span>{t.contactLabel}</span></div></div><LeadForm t={t} language={language}/></section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><BrandMark/><span>Fix<span className="brand-accent">All</span></span></a><p>{t.footer}</p><span className="footer-copy">© {new Date().getFullYear()} FIXALL</span></footer>
  </div>;
}
