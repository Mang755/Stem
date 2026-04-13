const lessons = [
  { id: 1, section: "Атом құрылысы", topic: "PhET виртуалды симуляторында изотоптар макетін құрастыру және массасын есептеу (T, M)" },
  { id: 2, section: "Атом құрылысы", topic: "Радиацияның түрлерін PhET симуляторы арқылы зерттеу (S, T)" },
  { id: 3, section: "Атом құрылысы", topic: "3D қаламмен немесе ермексазбен s, p, d орбитальдарының кеңістіктік макетін жасау (E)" },
  { id: 4, section: "Периодтық заң", topic: "Атом радиустарының өзгеру графигін MS Excel бағдарламасында сызу (T, M)" },
  { id: 5, section: "Периодтық заң", topic: "Элементтердің тотығу-тотықсыздануы: \"Химиялық хамелеон\" тәжірибесін бейнеге түсіріп талдау (S, T)" },
  { id: 6, section: "Химиялық байланыс", topic: "Chem3D бағдарламасында ковалентті молекулаларды (N2, O2, алмаз) модельдеу (T)" },
  { id: 7, section: "Химиялық байланыс", topic: "Иондық және металдық материалдардың электрөткізгіштігін тексеретін тізбек құрастыру (E)" },
  { id: 8, section: "Химиялық байланыс", topic: "Сутектік байланыс: судың беттік керілуін зерттеуге арналған тәжірибе жасау (S, E)" },
  { id: 9, section: "Химиялық байланыс", topic: "Ас тұзы мен графиттің 3D кристалдық торларын инженерлік құрастыру (E, M)" },
  { id: 10, section: "Стехиометрия", topic: "Массаның сақталу заңын электронды таразымен өлшеп, онлайн-калькуляторлар арқылы дәлелдеу (T, M)" },
  { id: 11, section: "Стехиометрия", topic: "Бөлінген газдың көлемін өлшейтін қарапайым құрылғыны қолдан жасау (E)" },
  { id: 12, section: "Стехиометрия", topic: "Өндірістегі реакция шығымын есептейтін математикалық алгоритм құру (M)" },
  { id: 13, section: "Термодинамика", topic: "Қарапайым калориметр құрастыру (E)" },
  { id: 14, section: "Термодинамика", topic: "Гесс заңы: бейтараптану реакциясының жылуын калориметрмен өлшеу (S, M)" },
  { id: 15, section: "Термодинамика", topic: "Энтропияны тұз кристалдарының өсу жылдамдығын видео арқылы зерттеу (S, T)" },
  { id: 16, section: "Кинетика", topic: "Химиялық реакция жылдамдығының уақытқа тәуелділігін онлайн симуляторларда зерттеу (T)" },
  { id: 17, section: "Кинетика", topic: "\"Пілге арналған тіс пастасы\" тәжірибесіндегі реагенттерді есептеу (M)" },
  { id: 18, section: "Кинетика", topic: "Сутегі асқын тотығының ыдырау жылдамдығын секундомермен өлшеп графиктеу (M, T)" },
  { id: 19, section: "Кинетика", topic: "Картоп немесе сәбіз құрамындағы ферменттерді биологиялық катализатор ретінде сынау (S)" },
  { id: 20, section: "Кинетика", topic: "Автомобиль катализаторының экологиялық макетін сызу (E)" },
  { id: 21, section: "Химиялық тепе-теңдік", topic: "Табиғи индикаторлар көмегімен қышқыл-негіз тепе-теңдігін бақылау (S)" },
  { id: 22, section: "Химиялық тепе-теңдік", topic: "Газдалған сусындардағы Ле-Шателье принципін зерттеу (S)" },
  { id: 23, section: "Химиялық тепе-теңдік", topic: "Тепе-теңдік константасын Excel формулалары арқылы есептеу (T, M)" },
  { id: 24, section: "Химиялық тепе-теңдік", topic: "\"Тиімді химиялық өндірістің макеті\" шағын жобасын қорғау (E)" },
  { id: 25, section: "Тотығу-тотықсыздану", topic: "Темірдің таттануын әртүрлі ортада суретке түсіріп, презентация жасау (S, T)" },
  { id: 26, section: "Тотығу-тотықсыздану", topic: "Металдардың белсенділік қатарын мультиметр көмегімен құрастыру (T)" },
  { id: 27, section: "Тотығу-тотықсыздану", topic: "Лимон немесе картоптан табиғи батарейка құрастыру (E)" },
  { id: 28, section: "7-топ (Галогендер)", topic: "Тұрмыстық ағартқыштардың матаға әсерін микроскоппен бақылау (S, T)" },
  { id: 29, section: "7-топ (Галогендер)", topic: "Тіс пастасындағы фтордың жұмыртқа қабығына қорғаныс әсерін зерттеу (S)" },
  { id: 30, section: "2-топ элементтері", topic: "Тұрмыстық судың кермектігін өлшеу және экологиялық су сүзгісін құрастыру (E)" },
  { id: 31, section: "2-топ элементтері", topic: "Мрамор немесе бормен қышқыл жаңбырдың ғимараттарға әсерін модельдеу (S)" },
  { id: 32, section: "Органикаға кіріспе", topic: "Органикалық молекулалардың 3D модельдерін Avogadro немесе ChemDraw бағдарламаларында құрастыру (T)" },
  { id: 33, section: "Органикаға кіріспе", topic: "Көмірсутектердің гомологтық қатарының қайнау температураларын Excel-де салыстыру (T, M)" },
  { id: 34, section: "Органикаға кіріспе", topic: "Құрылымдық изомерлердің кеңістіктік макетін модельмен жинау (E)" },
  { id: 35, section: "Органикаға кіріспе", topic: "Түрлі отындардың жылу бөлгіштік қабілетін калориметрмен өлшеу (S, M)" },
  { id: 36, section: "Органикаға кіріспе", topic: "Алкандардың жануынан бөлінетін CO2 мөлшерін есептеу және \"Жасыл отын\" жобасын ұсыну (M, E)" },
];

const tools = [
  { name: "PhET Simulations", url: "https://phet.colorado.edu/" },
  { name: "ChemCollective", url: "https://chemcollective.org/" },
  { name: "Algodoo", url: "http://www.algodoo.com/" },
  { name: "BioDigital Human", url: "https://www.biodigital.com/" },
  { name: "Learn.Genetics", url: "https://learn.genetics.utah.edu/" },
  { name: "Stellarium Web", url: "https://stellarium-web.org/" },
  { name: "LabXchange", url: "https://www.labxchange.org/" },
  { name: "Desmos Classroom", url: "https://teacher.desmos.com/" },
  { name: "GeoGebra", url: "https://www.geogebra.org/" },
  { name: "Mathigon (Polypad)", url: "https://mathigon.org/polypad" },
  { name: "Graspable Math", url: "https://graspablemath.com/" },
  { name: "Whiteboard.fi", url: "https://whiteboard.fi/" },
  { name: "Tinkercad", url: "https://www.tinkercad.com/" },
  { name: "VEXcode VR", url: "https://vr.vex.com/" },
  { name: "Wokwi", url: "https://wokwi.com/" },
  { name: "Scratch", url: "https://scratch.mit.edu/" },
  { name: "CoSpaces Edu", url: "https://cospaces.io/edu/" },
  { name: "Edpuzzle", url: "https://edpuzzle.com/" },
  { name: "Blooket", url: "https://www.blooket.com/" },
  { name: "Nearpod", url: "https://nearpod.com/" },
  { name: "Wordwall", url: "https://wordwall.net/" },
];

const lessonPlanDocs = new Map([
  // Сабақ жоспарлары осы жерге ретімен қосылады.
  // Мысалы: [1, "docs/sabak-jospary/01-sabak-jospary.docx"],
  [1, "docs/sabak-jospary/1.docx"],
  [2, "docs/sabak-jospary/2.docx"],
  [3, "docs/sabak-jospary/3.docx"],
  [4, "docs/sabak-jospary/4.docx"],
  [5, "docs/sabak-jospary/5.docx"],
  [6, "docs/sabak-jospary/6.docx"],
  [7, "docs/sabak-jospary/7.docx"],
  [8, "docs/sabak-jospary/8.docx"],
  [9, "docs/sabak-jospary/9.docx"],
  [10, "docs/sabak-jospary/10.docx"],
  [11, "docs/sabak-jospary/11.docx"],
  [12, "docs/sabak-jospary/12.docx"],
  [13, "docs/sabak-jospary/13.docx"],
]);

function getLessonPreviewHtml(lessonId) {
  if (!window.lessonPlanPreviews) return "";
  return window.lessonPlanPreviews[lessonId] || window.lessonPlanPreviews[String(lessonId)] || "";
}

function getLessonWordDoc(lessonId) {
  if (!window.lessonPlanWordDocs) return null;
  return window.lessonPlanWordDocs[lessonId] || window.lessonPlanWordDocs[String(lessonId)] || null;
}

function buildWordDownloadLink(lessonId, fallbackPath, className, label) {
  return `<a class="${className}" href="${fallbackPath || "#"}" download data-word-doc="${lessonId}">${label}</a>`;
}

function decodeBase64ToBlob(base64, mimeType) {
  const binary = atob(base64);
  const chunkSize = 1024;
  const chunks = [];

  for (let offset = 0; offset < binary.length; offset += chunkSize) {
    const slice = binary.slice(offset, offset + chunkSize);
    const bytes = new Uint8Array(slice.length);

    for (let i = 0; i < slice.length; i += 1) {
      bytes[i] = slice.charCodeAt(i);
    }

    chunks.push(bytes);
  }

  return new Blob(chunks, { type: mimeType });
}

function wireWordDownloadLinks() {
  document.querySelectorAll("[data-word-doc]").forEach((link) => {
    if (link.dataset.wordBound === "1") return;
    link.dataset.wordBound = "1";

    link.addEventListener("click", (event) => {
      const wordDoc = getLessonWordDoc(link.dataset.wordDoc);
      if (!wordDoc) return;

      event.preventDefault();

      const blob = decodeBase64ToBlob(
        wordDoc.data,
        wordDoc.mime || "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      );
      const objectUrl = URL.createObjectURL(blob);
      const tempLink = document.createElement("a");
      tempLink.href = objectUrl;
      tempLink.download = wordDoc.name || `${link.dataset.wordDoc}.docx`;
      document.body.appendChild(tempLink);
      tempLink.click();
      tempLink.remove();

      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1200);
    });
  });
}

function getLesson(id) {
  return lessons.find((lesson) => lesson.id === id);
}

function getHostLabel(url) {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch (error) {
    return url;
  }
}

function renderKtjLessons() {
  const list = document.getElementById("ktj-lessons");
  if (!list) return;

  const badge = document.getElementById("lesson-count");
  if (badge) badge.textContent = `${lessons.length} сабақ`;

  list.innerHTML = lessons
    .map(
      (lesson) => `
        <a class="lesson-item" href="lesson.html?id=${lesson.id}">
          <span class="lesson-number">${lesson.id}</span>
          <div class="lesson-copy">
            <p class="lesson-section">${lesson.section}</p>
            <h3>${lesson.topic}</h3>
          </div>
        </a>
      `,
    )
    .join("");
}

function renderLessonPlansPage() {
  const list = document.getElementById("lesson-plan-list");
  if (!list) return;

  const badge = document.getElementById("lesson-plan-count");
  if (badge) badge.textContent = `${lessons.length} тақырып`;

  list.innerHTML = lessons
    .map((lesson) => {
      const docPath = lessonPlanDocs.get(lesson.id);
      const openButton = `<a class="download-link" href="lesson.html?id=${lesson.id}">Сабақты ашу</a>`;
      const wordButton = docPath
        ? buildWordDownloadLink(lesson.id, docPath, "plan-download-link", "Word жүктеп алу")
        : `<span class="plan-download-link is-disabled">Word құжаты қосылады</span>`;

      return `
        <article class="plan-card">
          <div class="plan-head">
            <span class="lesson-number">${lesson.id}</span>
            <div class="lesson-copy">
              <p class="lesson-section">${lesson.section}</p>
              <h3>${lesson.topic}</h3>
              <p class="section-note">Көк батырма арқылы сабақтың ішкі беті ашылады. Ішінде ҚМЖ және Презентация бөлімдері тұрады.</p>
            </div>
          </div>
          <div class="plan-actions">
            ${openButton}
            ${wordButton}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderLessonPage() {
  const container = document.getElementById("lesson-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const lessonId = Number(params.get("id")) || 1;
  const lesson = getLesson(lessonId);

  if (!lesson) {
    container.innerHTML = "<p>Сабақ табылмады.</p>";
    return;
  }

  const qmjPath = lessonPlanDocs.get(lessonId);
  const previous = lessonId > 1 ? `<a class="btn-secondary action-link" href="lesson.html?id=${lessonId - 1}">Алдыңғы сабақ</a>` : "";
  const next = lessonId < lessons.length ? `<a class="btn-secondary action-link" href="lesson.html?id=${lessonId + 1}">Келесі сабақ</a>` : "";
  const qmjBlock = qmjPath
    ? `
      <div class="material-box">
        <strong>ҚМЖ құжаты тіркелген</strong>
        <p>Осы сабақтың қысқа мерзімді жоспары дайын. Төмендегі батырма арқылы Word форматында жүктеп алуға болады.</p>
        <div class="detail-actions">
          ${buildWordDownloadLink(lessonId, qmjPath, "download-link", "Word күйінде жүктеп алу")}
        </div>
      </div>
    `
    : `
      <div class="material-box">
        <strong>ҚМЖ құжаты әзірге қосылмаған</strong>
        <p>Бұл сабақтың құжаты кейін осы жерге тіркеледі.</p>
      </div>
    `;

  container.innerHTML = `
    <div class="detail-card">
      <p class="lesson-section">Элективті курс • ${lesson.section}</p>
      <h2>${lessonId}-сабақ</h2>
      <h3>${lesson.topic}</h3>
      <p class="section-note">Осы сабақ үшін ҚМЖ мен презентация материалдары осы беттен ашылады.</p>
      ${qmjBlock}
      <div class="resource-grid">
        <a class="resource-card" href="material.html?id=${lessonId}&type=qmj">
          <strong>ҚМЖ бетін ашу</strong>
          <span>Осы сабаққа тіркелген Word құжатын көру және жүктеу</span>
        </a>
        <a class="resource-card" href="material.html?id=${lessonId}&type=presentation">
          <strong>Презентация ашу</strong>
          <span>Слайд материалы мен таныстырылым беті</span>
        </a>
      </div>
      <div class="detail-actions">
        <a class="btn-secondary action-link" href="sabak-jospary.html">Сабақ жоспарларына қайту</a>
        ${previous}
        ${next}
      </div>
    </div>
  `;
}

function renderMaterialPage() {
  const container = document.getElementById("material-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const lessonId = Number(params.get("id")) || 1;
  const type = params.get("type") === "presentation" ? "presentation" : "qmj";
  const lesson = getLesson(lessonId);

  if (!lesson) {
    container.innerHTML = "<p>Материал табылмады.</p>";
    return;
  }

  const qmjPath = lessonPlanDocs.get(lessonId);
  const previewPath = qmjPath ? qmjPath.replace("docs/sabak-jospary/", "docs/sabak-jospary/previews/").replace(/\.docx$/i, ".html") : "";
  const previewHtml = getLessonPreviewHtml(lessonId);
  const title = type === "presentation" ? "Презентация" : "ҚМЖ";

  let note = "";
  let materialBlock = "";

  if (type === "presentation") {
    note = "Бұл бетке кейін PowerPoint немесе PDF презентация файлын жалғаймыз.";
    materialBlock = `
      <div class="material-box">
        <strong>Презентация беті дайын тұр</strong>
        <p>Презентация материалы дайын болғанда осы жерге тіркеледі.</p>
      </div>
    `;
  } else if (qmjPath) {
    note = "Осы сабақтың ҚМЖ ақпараты төменде бірден көрінеді. Қаласаңыз, Word құжатын да жүктеп ала аласыз.";
    materialBlock = `
      <div class="detail-actions">
        ${buildWordDownloadLink(lessonId, qmjPath, "download-link", "Word күйінде жүктеп алу")}
      </div>
      <div class="doc-preview-shell">
        <iframe id="doc-preview-frame-${lessonId}" class="doc-preview-frame" ${previewHtml ? "" : `src="${previewPath}"`} title="${lessonId}-сабақ ҚМЖ preview"></iframe>
      </div>
    `;
  } else {
    note = "Бұл сабақтың ҚМЖ құжаты әлі қосылмаған.";
    materialBlock = `
      <div class="material-box">
        <strong>ҚМЖ беті дайын тұр</strong>
        <p>Бұл сабаққа құжат қосылған кезде осы жерден жүктеп алуға болады.</p>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="detail-card">
      <p class="lesson-section">${lesson.section}</p>
      <h2>${title}</h2>
      <h3>${lessonId}-сабақ: ${lesson.topic}</h3>
      <p class="section-note">${note}</p>
      ${materialBlock}
      <div class="detail-actions">
        <a class="btn-secondary action-link" href="lesson.html?id=${lessonId}">Сабақ бетіне қайту</a>
        <a class="btn-secondary action-link" href="sabak-jospary.html">Сабақ жоспарларына қайту</a>
      </div>
    </div>
  `;

  if (type === "qmj" && previewHtml) {
    const frame = document.getElementById(`doc-preview-frame-${lessonId}`);
    if (frame) frame.srcdoc = previewHtml;
  }
}

function renderToolsPage() {
  const list = document.getElementById("tool-links");
  if (!list) return;

  const badge = document.getElementById("tool-count");
  if (badge) badge.textContent = `${tools.length} сайт`;

  list.innerHTML = tools
    .map(
      (tool, index) => `
        <a class="lesson-item" href="${tool.url}" target="_blank" rel="noopener noreferrer">
          <span class="lesson-number">${index + 1}</span>
          <div class="lesson-copy">
            <p class="lesson-section">Қосымша ресурс</p>
            <h3>${tool.name}</h3>
            <p class="tool-url">${getHostLabel(tool.url)}</p>
          </div>
        </a>
      `,
    )
    .join("");
}

renderKtjLessons();
renderLessonPlansPage();
renderLessonPage();
renderMaterialPage();
wireWordDownloadLinks();
renderToolsPage();
