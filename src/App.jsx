import { useEffect, useState } from "react";
import "./App.css";

const translations = {
  RU: {
    tagline:"Решаем любые онлайн-задачи", title:"Решаем. Создаём. Развиваем.",
    subtitle:"Сайты, дизайн, боты, тексты, переводы, маркетинг и помощь бизнесу — в одном месте.",
    primary:"Оставить заявку", secondary:"Узнать больше", menu:"МЕНЮ",
    links:["Главная","Услуги","Как мы работаем","О FixAll","FAQ","Контакты"],
    menuTitle:"Чем мы можем помочь?", menuText:"Выберите раздел или расскажите нам о своей задаче.",
    servicesTitle:"Цифровые решения для ваших идей", servicesLead:"Подключаем подходящих специалистов и помогаем довести задачу до результата.",
    services:[["Сайты и веб-разработка","Сайты компаний, лендинги, интернет-проекты и доработки."],["Дизайн и визуал","Логотипы, фирменный стиль, баннеры и материалы для бизнеса."],["Боты и автоматизация","Telegram-боты, формы, интеграции и автоматизация процессов."],["Тексты и переводы","Тексты для сайтов, описания, редактура и переводы."],["Маркетинг и продвижение","Контент, реклама и развитие присутствия онлайн."],["Помощь бизнесу","Подготовка запуска, документы и организационные задачи."]],
    processTitle:"От первой идеи до готового результата", steps:[["01","Расскажите о задаче","Опишите, что нужно сделать и какой результат вы ожидаете."],["02","Получите оценку","Уточним детали, сроки, стоимость и подходящий формат."],["03","Подтвердите заказ","После согласования условий приступим к выполнению."],["04","Получите результат","Передадим готовую работу и согласуем необходимые правки."]],
    aboutTitle:"Ваш партнёр в цифровом мире",aboutText:"FixAll помогает людям и компаниям решать цифровые и организационные задачи. Мы принимаем запрос, оцениваем его и подбираем подходящий способ выполнения.",aboutNote:"Каждая задача оценивается отдельно. Сроки и стоимость подтверждаются до начала работы.",
    faqTitle:"Частые вопросы",faqs:[["С какими задачами можно обратиться?","Сайт, дизайн, бот, текст, перевод, маркетинг или другая задача — отправьте описание, и мы оценим, сможем ли помочь."],["Сколько стоит работа?","Стоимость зависит от объёма и сложности. Мы сообщим цену до начала выполнения."],["Когда будет готов результат?","Срок зависит от задачи и согласуется до подтверждения заказа."],["Можно ли обратиться на другом языке?","Да. Вы можете отправить запрос на удобном языке."]],
    contactTitle:"Давайте создадим что-то вместе",contactText:"Расскажите о своей задаче — мы свяжемся с вами, уточним детали и подготовим предложение.",
    category:"Что нужно сделать",choose:"Выберите категорию",cats:["Сайт","Дизайн / логотип","Боты / автоматизация","Тексты / переводы","Маркетинг / реклама","Помощь бизнесу","Другая задача"],
    name:"Ваше имя",contact:"Email или Telegram",task:"Кратко опишите задачу (необязательно)",phTask:"Что нужно сделать, для кого и к какому сроку",send:"Отправить заявку",
    sent:"Спасибо! Заявка отправлена. Мы свяжемся с вами.",error:"Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.",
    footer:"Решаем задачи. Помогаем двигаться дальше."
  },
  EN: {
    tagline:"We solve online tasks",title:"We solve. We create. We grow.",
    subtitle:"Websites, design, bots, content, translations, marketing and business support — all in one place.",
    primary:"Start a project",secondary:"Explore services",menu:"MENU",
    links:["Home","Services","How it works","About FixAll","FAQ","Contact"],menuTitle:"How can we help?",menuText:"Choose a section or tell us what you need.",
    servicesTitle:"Digital solutions for your ideas",servicesLead:"We match your task with a suitable specialist and help move it towards a result.",
    services:[["Websites & development","Business websites, landing pages and web projects."],["Design & visuals","Logos, brand identity, banners and business materials."],["Bots & automation","Telegram bots, forms, integrations and workflow automation."],["Content & translation","Website copy, descriptions, editing and translations."],["Marketing & growth","Content, advertising and online presence."],["Business support","Launch preparation, documents and operational tasks."]],
    processTitle:"From the first idea to the finished result",steps:[["01","Tell us about your task","Describe what you need and the result you expect."],["02","Get an estimate","We clarify the scope, timeline, price and best approach."],["03","Confirm the order","Once the details are agreed, work can begin."],["04","Receive the result","We deliver the work and discuss any necessary revisions."]],
    aboutTitle:"Your partner in the digital world",aboutText:"FixAll helps individuals and businesses with digital and operational tasks. We review each request and find an appropriate way to get it done.",aboutNote:"Every task is assessed individually. Price and timeline are confirmed before work starts.",
    faqTitle:"Frequently asked questions",faqs:[["What can I ask FixAll to do?","Websites, design, bots, content, translations, marketing or another task — send us a description and we will assess it."],["How much does it cost?","The price depends on scope and complexity. We provide an estimate before work begins."],["How long will it take?","Timing depends on the task and is agreed before the order is confirmed."],["Can I contact you in another language?","Yes. Send your request in the language you are comfortable with."]],
    contactTitle:"Let's create something together",contactText:"Tell us what you need. We will get in touch, clarify the details and prepare an offer.",
    category:"What do you need",choose:"Choose a category",cats:["Website","Design / logo","Bots / automation","Content / translation","Marketing / advertising","Business support","Other task"],
    name:"Your name",contact:"Email or Telegram",task:"Briefly describe your task (optional)",phTask:"What you need, for whom and by when",send:"Send request",
    sent:"Thank you! Your request has been sent. We will contact you soon.",error:"Could not send your request. Check your connection and try again.",
    footer:"Solving tasks. Helping you move forward."
  },
  IT: {
    tagline:"Risolviamo attività online",title:"Risolviamo. Creiamo. Cresciamo.",
    subtitle:"Siti web, design, bot, testi, traduzioni, marketing e supporto alle attività — in un unico posto.",
    primary:"Avvia un progetto",secondary:"Scopri i servizi",menu:"MENU",
    links:["Home","Servizi","Come funziona","Chi è FixAll","FAQ","Contatti"],menuTitle:"Come possiamo aiutarti?",menuText:"Scegli una sezione o raccontaci la tua esigenza.",
    servicesTitle:"Soluzioni digitali per le tue idee",servicesLead:"Individuiamo il professionista adatto e ti aiutiamo a raggiungere il risultato.",
    services:[["Siti web e sviluppo","Siti aziendali, landing page e progetti web."],["Design e grafica","Loghi, identità visiva, banner e materiali aziendali."],["Bot e automazione","Bot Telegram, moduli, integrazioni e automazioni."],["Testi e traduzioni","Testi per siti, descrizioni, revisione e traduzioni."],["Marketing e promozione","Contenuti, pubblicità e presenza online."],["Supporto alle attività","Preparazione al lancio, documenti e attività organizzative."]],
    processTitle:"Dalla prima idea al risultato finale",steps:[["01","Raccontaci la tua esigenza","Descrivi cosa serve e quale risultato desideri."],["02","Ricevi una valutazione","Definiamo dettagli, tempi, prezzo e modalità."],["03","Conferma l'ordine","Dopo aver concordato tutto, iniziamo il lavoro."],["04","Ricevi il risultato","Consegniamo il lavoro e concordiamo eventuali modifiche."]],
    aboutTitle:"Il tuo partner nel mondo digitale",aboutText:"FixAll aiuta privati e aziende con attività digitali e organizzative. Esaminiamo ogni richiesta e individuiamo il modo più adatto per realizzarla.",aboutNote:"Ogni richiesta viene valutata singolarmente. Prezzo e tempi sono confermati prima dell'inizio.",
    faqTitle:"Domande frequenti",faqs:[["Per quali attività posso contattarvi?","Siti web, design, bot, testi, traduzioni, marketing o altro: inviaci una descrizione."],["Quanto costa?","Il prezzo dipende dall'attività. Forniamo una stima prima di iniziare."],["Quanto tempo serve?","I tempi dipendono dal progetto e vengono concordati in anticipo."],["Posso scrivervi in un'altra lingua?","Sì, puoi inviare la richiesta nella lingua che preferisci."]],
    contactTitle:"Creiamo qualcosa insieme",contactText:"Descrivi la tua richiesta: ti contatteremo per chiarire i dettagli e preparare una proposta.",
    category:"Di cosa hai bisogno",choose:"Scegli una categoria",cats:["Sito web","Design / logo","Bot / automazione","Testi / traduzioni","Marketing / pubblicità","Supporto alle attività","Altra richiesta"],
    name:"Il tuo nome",contact:"Email o Telegram",task:"Descrivi brevemente la richiesta (facoltativo)",phTask:"Cosa ti serve, per chi e entro quando",send:"Invia richiesta",
    sent:"Grazie! Richiesta inviata. Ti contatteremo presto.",error:"Invio non riuscito. Controlla la connessione e riprova.",
    footer:"Risolviamo problemi. Ti aiutiamo ad andare avanti."
  },
  RO: {
    tagline:"Rezolvăm sarcini online",title:"Rezolvăm. Creăm. Dezvoltăm.",
    subtitle:"Site-uri, design, boți, texte, traduceri, marketing și sprijin pentru afaceri — într-un singur loc.",
    primary:"Începe un proiect",secondary:"Vezi serviciile",menu:"MENIU",
    links:["Acasă","Servicii","Cum lucrăm","Despre FixAll","Întrebări","Contact"],menuTitle:"Cu ce te putem ajuta?",menuText:"Alege o secțiune sau spune-ne de ce ai nevoie.",
    servicesTitle:"Soluții digitale pentru ideile tale",servicesLead:"Identificăm specialistul potrivit și te ajutăm să ajungi la rezultat.",
    services:[["Site-uri și dezvoltare","Site-uri pentru companii, pagini de prezentare și proiecte web."],["Design și identitate","Logo-uri, identitate vizuală, bannere și materiale."],["Boți și automatizare","Boți Telegram, formulare, integrări și automatizări."],["Texte și traduceri","Texte pentru site-uri, descrieri, editare și traduceri."],["Marketing și promovare","Conținut, publicitate și prezență online."],["Sprijin pentru afaceri","Pregătirea lansării, documente și sarcini organizatorice."]],
    processTitle:"De la prima idee la rezultatul final",steps:[["01","Spune-ne despre sarcină","Descrie ce ai nevoie și ce rezultat aștepți."],["02","Primești o estimare","Clarificăm detaliile, termenul, prețul și abordarea."],["03","Confirmi comanda","După ce stabilim condițiile, începem lucrul."],["04","Primești rezultatul","Predăm lucrarea și discutăm eventualele modificări."]],
    aboutTitle:"Partenerul tău în lumea digitală",aboutText:"FixAll ajută persoanele și companiile cu sarcini digitale și organizatorice. Analizăm fiecare cerere și alegem o metodă potrivită de realizare.",aboutNote:"Fiecare sarcină este evaluată individual. Prețul și termenul sunt confirmate înainte de începere.",
    faqTitle:"Întrebări frecvente",faqs:[["Cu ce solicitări vă pot contacta?","Site-uri, design, boți, texte, traduceri, marketing sau alte sarcini."],["Cât costă?","Prețul depinde de volum și complexitate. Îți comunicăm estimarea înainte de începere."],["Cât durează?","Termenul depinde de sarcină și este stabilit în prealabil."],["Pot scrie în altă limbă?","Da. Trimite cererea în limba preferată."]],
    contactTitle:"Hai să creăm ceva împreună",contactText:"Descrie sarcina. Te vom contacta pentru detalii și o ofertă.",
    category:"De ce ai nevoie",choose:"Alege o categorie",cats:["Site web","Design / logo","Boți / automatizare","Texte / traduceri","Marketing / publicitate","Sprijin pentru afaceri","Altă sarcină"],
    name:"Numele tău",contact:"Email sau Telegram",task:"Descrie pe scurt sarcina (opțional)",phTask:"Ce ai nevoie, pentru cine și până când",send:"Trimite cererea",
    sent:"Mulțumim! Cererea a fost trimisă. Te vom contacta în curând.",error:"Cererea nu a putut fi trimisă. Verifică conexiunea și încearcă din nou.",
    footer:"Rezolvăm sarcini. Te ajutăm să mergi mai departe."
  },
  ES: {
    tagline:"Resolvemos tareas online",title:"Resolvemos. Cream. Impulsamos.",
    subtitle:"Webs, diseño, bots, textos, traducciones, marketing y apoyo empresarial — todo en un solo lugar.",
    primary:"Iniciar proyecto",secondary:"Ver servicios",menu:"MENÚ",
    links:["Inicio","Servicios","Cómo trabajamos","Sobre FixAll","Preguntas","Contacto"],menuTitle:"¿Cómo podemos ayudarte?",menuText:"Elige una sección o cuéntanos qué necesitas.",
    servicesTitle:"Soluciones digitales para tus ideas",servicesLead:"Buscamos al especialista adecuado y te ayudamos a alcanzar el resultado.",
    services:[["Web y desarrollo","Webs para empresas, páginas de aterrizaje y proyectos digitales."],["Diseño e identidad","Logotipos, identidad visual, banners y materiales."],["Bots y automatización","Bots de Telegram, formularios, integraciones y automatizaciones."],["Textos y traducciones","Textos web, descripciones, edición y traducciones."],["Marketing y promoción","Contenido, publicidad y presencia online."],["Apoyo empresarial","Preparación de lanzamientos, documentos y tareas organizativas."]],
    processTitle:"De la primera idea al resultado final",steps:[["01","Cuéntanos tu tarea","Describe qué necesitas y qué resultado esperas."],["02","Recibe una estimación","Aclaramos el alcance, el plazo, el precio y el enfoque."],["03","Confirma el pedido","Cuando acordemos los detalles, comenzaremos."],["04","Recibe el resultado","Entregamos el trabajo y acordamos los cambios necesarios."]],
    aboutTitle:"Tu socio en el mundo digital",aboutText:"FixAll ayuda a particulares y empresas con tareas digitales y organizativas. Revisamos cada solicitud y buscamos la forma adecuada de realizarla.",aboutNote:"Cada tarea se evalúa individualmente. El precio y el plazo se confirman antes de empezar.",
    faqTitle:"Preguntas frecuentes",faqs:[["¿Qué tareas puedo solicitar?","Webs, diseño, bots, textos, traducciones, marketing u otra tarea. Envíanos una descripción."],["¿Cuánto cuesta?","El precio depende del alcance y la complejidad. Te damos una estimación antes de empezar."],["¿Cuánto tardará?","El plazo depende de la tarea y se acuerda antes de confirmar el pedido."],["¿Puedo escribir en otro idioma?","Sí. Puedes enviar tu solicitud en el idioma que prefieras."]],
    contactTitle:"Creemos algo juntos",contactText:"Describe tu tarea. Nos pondremos en contacto para aclarar los detalles y preparar una propuesta.",
    category:"Qué necesitas",choose:"Elige una categoría",cats:["Sitio web","Diseño / logotipo","Bots / automatización","Textos / traducciones","Marketing / publicidad","Apoyo empresarial","Otra tarea"],
    name:"Tu nombre",contact:"Email o Telegram",task:"Describe brevemente tu tarea (opcional)",phTask:"Qué necesitas, para quién y para cuándo",send:"Enviar solicitud",
    sent:"¡Gracias! Solicitud enviada. Nos pondremos en contacto pronto.",error:"No se pudo enviar la solicitud. Comprueba la conexión e inténtalo de nuevo.",
    footer:"Resolvemos tareas. Te ayudamos a avanzar."
  }
};

const serviceIcons = ["globe","pen","bot","languages","chart","briefcase"];
const iconPaths = {
  globe:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
  pen:<><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"/><path d="m14.5 7.5 3 3"/></>,
  bot:<><rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 3v4M8 12h.01M16 12h.01M9 16h6"/></>,
  languages:<><path d="m4 5 7 0M7.5 3v2c0 5-2 8-5 10M4 9c1 2 3 4 5 5M13 20l5-12 5 12M15 16h6"/></>,
  chart:<><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-7"/></>,
  briefcase:<><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
  arrow:<><path d="M5 12h14M13 6l6 6-6 6"/></>,close:<><path d="m6 6 12 12M18 6 6 18"/></>,
  menu:<><path d="M4 7h16M4 12h16M4 17h16"/></>,check:<><path d="m5 12 4 4L19 6"/></>,spark:<><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></>
};
function Icon({name,size=22}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]||iconPaths.spark}</svg>}
function BrandMark(){return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 44 44" fill="none"><path d="M8 28 17 9h20L28 28H8Z" fill="currentColor"/><path d="M15 23h17l-5 11H10l5-11Z" fill="currentColor" opacity=".72"/></svg></span>}

const CATEGORY_RU=["Сайт","Дизайн / логотип","Боты / автоматизация","Тексты / переводы","Маркетинг / реклама","Помощь бизнесу","Другая задача"];

function LeadForm({t,language}){
  const [status,setStatus]=useState("idle");
  const submitLead=async(event)=>{
    event.preventDefault();if(status==="sending")return;
    const form=event.currentTarget;const data=new FormData(form);
    const category=CATEGORY_RU[Number(data.get("category"))]||CATEGORY_RU[6];
    const description=String(data.get("task")||"").trim();setStatus("sending");
    try{
      const response=await fetch("https://fixall-leads.fixall.workers.dev/lead",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name:data.get("name"),contact:data.get("contact"),message:`Категория: ${category} · Язык сайта: ${language}\n\n${description||"(описание не указано)"}`,website:data.get("website")})
      });
      const result=await response.json();if(!result.ok)throw new Error("send failed");
      form.reset();setStatus("sent");
    }catch{setStatus("error")}
  };
  return <form className="contact-form" onSubmit={submitLead}>
    <label>{t.category}<select required name="category" defaultValue=""><option value="" disabled>{t.choose}</option>{t.cats.map((label,index)=><option key={index} value={index}>{label}</option>)}</select></label>
    <label>{t.name}<input required name="name" maxLength="100" autoComplete="name"/></label>
    <label>{t.contact}<input required name="contact" maxLength="150" placeholder="email · Telegram · WhatsApp"/></label>
    <label>{t.task}<textarea name="task" rows="4" maxLength="2800" placeholder={t.phTask}/></label>
    <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" className="honeypot"/>
    <button className="button button-primary" type="submit" disabled={status==="sending"}>{status==="sending"?"...":t.send}<Icon name="arrow" size={19}/></button>
    {status==="sent"&&<p className="form-message" role="status">{t.sent}</p>}
    {status==="error"&&<p className="form-message error" role="alert">{t.error}</p>}
  </form>
}

export default function App(){
  const [language,setLanguage]=useState("RU"),[menuOpen,setMenuOpen]=useState(false),[faqOpen,setFaqOpen]=useState(0);
  const t=translations[language];
  const goTo=(id)=>{setMenuOpen(false);document.getElementById(id)?.scrollIntoView({behavior:"smooth"})};
  useEffect(()=>{document.documentElement.lang=language.toLowerCase()},[language]);
  useEffect(()=>{document.body.classList.toggle("menu-is-open",menuOpen);return()=>document.body.classList.remove("menu-is-open")},[menuOpen]);
  return <div className="site-shell">
    <header className="topbar"><a className="brand" href="#home" onClick={()=>setMenuOpen(false)}><BrandMark/><span>Fix<span className="brand-accent">All</span></span></a>
      <div className="topbar-right"><span className="topbar-caption">{t.tagline}</span><button className={`menu-trigger ${menuOpen?"is-open":""}`} onClick={()=>setMenuOpen(!menuOpen)} aria-label={menuOpen?"Close menu":"Open menu"} aria-expanded={menuOpen}><span>{t.menu}</span><Icon name={menuOpen?"close":"menu"} size={21}/></button></div>
    </header>
    {menuOpen&&<div className="menu-backdrop" onClick={()=>setMenuOpen(false)}/>}
    <aside className={`side-menu ${menuOpen?"side-menu-open":""}`} aria-hidden={!menuOpen}>
      <div className="side-menu-head"><div className="brand"><BrandMark/><span>Fix<span className="brand-accent">All</span></span></div><button className="icon-button" onClick={()=>setMenuOpen(false)} aria-label="Close menu"><Icon name="close"/></button></div>
      <div className="menu-intro"><span className="eyebrow">FIXALL / NAVIGATION</span><h2>{t.menuTitle}</h2><p>{t.menuText}</p></div>
      <nav className="menu-links">{t.links.map((label,index)=>{const ids=["home","services","process","about","faq","contact"];return <button key={label} onClick={()=>goTo(ids[index])}><span className="menu-index">0{index+1}</span><span>{label}</span><Icon name="arrow" size={18}/></button>})}</nav>
      <div className="language-area"><span className="eyebrow">LANGUAGE / ЯЗЫК</span><div className="language-options">{["RU","EN","IT","RO","ES"].map(code=><button key={code} className={language===code?"language-active":""} onClick={()=>setLanguage(code)}>{code}</button>)}</div></div>
      <button className="button button-primary menu-cta" onClick={()=>goTo("contact")}>{t.primary}<Icon name="arrow" size={18}/></button>
      <div className="menu-footer">FIXALL <span>·</span> DIGITAL TASKS, DONE RIGHT</div>
    </aside>
    <main>
      <section className="hero" id="home">
        <div className="hero-grid"/><div className="hero-glow hero-glow-one"/><div className="hero-glow hero-glow-two"/>
        <div className="hero-stars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
        <div className="hero-content"><div className="hero-pill"><span className="pill-dot"/><Icon name="spark" size={15}/>{t.tagline}</div>
          <p className="hero-kicker">DIGITAL SERVICES / WORLDWIDE</p><h1>{t.title.split(". ").map((part,i)=><span className={i===2?"gradient-text":""} key={i}>{part}{i<2?".":""}<br/></span>)}</h1>
          <p className="hero-description">{t.subtitle}</p>
          <div className="hero-actions"><button className="button button-primary" onClick={()=>goTo("contact")}>{t.primary}<Icon name="arrow" size={19}/></button><button className="button button-secondary" onClick={()=>goTo("services")}>{t.secondary}<Icon name="arrow" size={18}/></button></div>
          <div className="hero-meta"><span><i/>{language==="RU"?"Работаем с запросами из разных стран":"Worldwide project support"}</span><span>RU · EN · IT · RO · ES</span></div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="planet-aura"/><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/><div className="planet"><div className="planet-land"/><div className="planet-shade"/><div className="planet-highlight"/></div><span className="art-node node-a"/><span className="art-node node-b"/><span className="art-node node-c"/><div className="planet-satellite">F</div><div className="art-label"><span className="art-label-dot"/> ONE REQUEST. THE RIGHT SOLUTION.</div></div>
        <div className="hero-stat"><span className="stat-icon"><Icon name="chart" size={24}/></span><strong>360°</strong><small>Digital solutions</small><span className="stat-line"/></div>
        <div className="hero-bottom-line"><span>01 / 04</span><span>FROM IDEA TO DONE</span></div>
      </section>
      <section className="section services-section" id="services"><div className="section-heading"><div><span className="eyebrow">WHAT WE DO</span><h2>{t.servicesTitle}</h2></div><p>{t.servicesLead}</p></div>
        <div className="services-grid">{t.services.map(([title,description],index)=><article className="service-card" key={title}><div className="service-card-top"><span className="service-icon"><Icon name={serviceIcons[index]} size={24}/></span><span className="service-number">0{index+1}</span></div><h3>{title}</h3><p>{description}</p><button className="text-link" onClick={()=>goTo("contact")}>{t.primary}<Icon name="arrow" size={16}/></button><span className="card-orb"/></article>)}</div>
      </section>
      <section className="section process-section" id="process"><div className="section-heading"><div><span className="eyebrow">HOW IT WORKS</span><h2>{t.processTitle}</h2></div></div><div className="steps-grid">{t.steps.map(([number,title,description])=><article className="step-card" key={number}><span className="step-number">{number}</span><div className="step-line"/><span className="step-icon"><Icon name="spark" size={21}/></span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section className="about-section" id="about"><div className="about-mark"><BrandMark/><span>FIXALL / ABOUT</span></div><div className="about-copy"><span className="eyebrow">A PRACTICAL PARTNER</span><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><div className="about-note"><Icon name="check" size={19}/><span>{t.aboutNote}</span></div></div><div className="about-visual"><div className="about-orbit"/><div className="about-emblem"><BrandMark/></div><span>FIXALL</span></div></section>
      <section className="section faq-section" id="faq"><div className="section-heading"><div><span className="eyebrow">NEED TO KNOW</span><h2>{t.faqTitle}</h2></div></div><div className="faq-list">{t.faqs.map(([question,answer],index)=><div className={`faq-item ${faqOpen===index?"faq-item-open":""}`} key={question}><button onClick={()=>setFaqOpen(faqOpen===index?-1:index)}><span>{question}</span><span className="faq-toggle">{faqOpen===index?"−":"+"}</span></button>{faqOpen===index&&<p>{answer}</p>}</div>)}</div></section>
      <section className="contact-section" id="contact"><div className="contact-copy"><span className="eyebrow">LET'S START</span><h2>{t.contactTitle}</h2><p>{t.contactText}</p><div className="contact-decoration"><BrandMark/><span>FIXALL / YOUR TASK, OUR NEXT PROJECT</span></div></div><LeadForm t={t} language={language}/></section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><BrandMark/><span>Fix<span className="brand-accent">All</span></span></a><p>{t.footer}</p><span className="footer-copy">© {new Date().getFullYear()} FIXALL</span></footer>
  </div>
}
