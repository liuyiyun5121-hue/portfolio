"use strict";

const data = window.portfolio;
const app = document.querySelector("#app");
const page = document.body.dataset.page;
const base = document.body.dataset.base || "";
const isCase = page.startsWith("case-");
const safe = value => String(value ?? "").replace(/[&<>"']/g, letter => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
})[letter]);
const path = file => safe(base + file);

function image(file, alt = "", className = "", eager = false) {
  return `<img src="${path(file)}" alt="${safe(alt)}" class="${className}" ${eager ? 'decoding="sync"' : 'loading="lazy" decoding="async"'}>`;
}

function navigation() {
  const active = isVisualCase ? "visual" : isCase ? "media" : page;
  const links = [["contents", "目录"], ["about", "关于我"], ["media", "新媒体作品"], ["visual", "交互与视觉"], ["course", "数字课程"]];
  return `<header class="nav-bar">
    <a class="wordmark" href="${path("index.html")}">${safe(data.name)}<span>作品集</span></a>
    <nav aria-label="作品集导航">${links.map(([id, label]) =>
      `<a href="${path(id+".html")}" ${id === active ? 'aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
  </header>`;
}

function entry() {
  return `<main class="cover" id="main">
    <canvas class="cover-ink" width="1600" height="900" aria-hidden="true"></canvas>
    <div class="cover-text">
      <p class="cover-name">${safe(data.name)}</p>
      <h1>作品集</h1>
      <p class="cover-en" lang="en">PORTFOLIO</p>
      <a class="blue-button" href="contents.html">翻开目录</a>
    </div>
    <div class="badge-scene">
      <div class="badge-clip" aria-hidden="true"><span></span></div>
      <figure class="id-card">
        <div class="badge-head"><span>${safe(data.name)}</span><span>内容创作</span></div>
        ${image("assets/portrait.jpg", "刘伊云证件照", "badge-photo", true)}
        <figcaption>策划 · AIGC · 剪辑</figcaption>
      </figure>
    </div>
  </main>`;
}

function folderIndex(chapter, index) {
  const inside = `<span class="index-tab">${String(index+1).padStart(2,"0")}</span><span class="index-title">${safe(chapter.title)}</span>
    ${chapter.page ? '<span class="index-action" aria-hidden="true">打开</span>' : '<span class="index-status">待续</span>'}`;
  return chapter.page
    ? `<a class="index-file index-${index}" href="${path(chapter.page)}">${inside}</a>`
    : `<div class="index-file index-${index} index-pending">${inside}</div>`;
}

function contents() {
  return `<main class="stage-scroll directory" id="main">
    <div class="directory-left">
      <h1>作品目录</h1>
      <p class="cover-en" lang="en">CONTENTS</p>
      <div class="directory-photos" aria-hidden="true">
        <figure>${image("assets/dragon-1.jpg", "", "", true)}</figure>
        <figure>${image("assets/roots.jpg", "", "", true)}</figure>
        <span class="binder-clip"></span>
      </div>
    </div>
    <div class="directory-files">
      <div class="file-underlay" aria-hidden="true"></div>
      <nav aria-label="四章目录" class="file-index">${data.chapters.map(folderIndex).join("")}</nav>
    </div>
  </main>`;
}

function profile() {
  const info = data.profile;
  return `<main class="stage-scroll profile-page" id="main">
    <div class="profile-sheet">
      <section class="bio">
        <p class="section-label">关于我</p>
        <h1>${safe(data.name)}</h1>
        <p class="school">${safe(info.school)}</p>
        <figure class="profile-photo">${image("assets/portrait.jpg", "刘伊云证件照", "", true)}</figure>
        <p class="intro">${safe(info.intro)}</p>
      </section>
      <div class="resume">
        <section class="resume-section internship">
          <h2>实习经历</h2>
          <ul>${info.internships.map(role => `<li>
            <div class="company-logos" aria-label="${safe(role.name)}">${role.logos.map(([file,label]) => image("assets/"+file,label,"",true)).join("")}</div>
            <strong>${safe(role.role)}</strong><time>${safe(role.period)}</time>
          </li>`).join("")}</ul>
        </section>
        <section class="resume-section awards">
          <h2>学业与荣誉</h2>
          <p class="education">${safe(info.education)}</p>
          <ul>${info.honors.map(([name,award]) => `<li><span>${safe(name)}</span><strong>${safe(award)}</strong></li>`).join("")}</ul>
        </section>
        <section class="resume-section skills">
          <h2>技能与证书</h2>
          <div>${info.skills.map(value => `<p>${safe(value)}</p>`).join("")}</div>
        </section>
      </div>
    </div>
  </main>`;
}

function featuredCard(id) {
  const work = data.cases[id];
  return `<a class="featured-card featured-${id}" href="${path("cases/"+id+".html")}">
    <div class="featured-image">${image(work.cover,"","",true)}</div>
    <div class="featured-text"><p class="section-label">${safe(work.category)}</p>
      <h3>${safe(work.cardTitle || work.title)}</h3>
      <p>${safe(work.cardLine)}</p>
    </div>
  </a>`;
}

function folderCard(work,index) {
  return `<button class="small-file" type="button" data-archive="${index}" aria-haspopup="dialog">
    <span class="small-tab" aria-hidden="true"></span>
    <span class="small-photo">${image(work.cover)}</span>
    <span class="small-title">${safe(work.title)}</span>
  </button>`;
}

function media() {
  return `<main class="stage-scroll media" id="main">
    <header class="media-title">
      <h1>新媒体内容策划与制作</h1>
      <div class="media-switch" aria-label="作品列表">
        <a href="#重点作品" data-view="feature">重点作品</a>
        <a href="#更多作品" data-view="archive">更多作品</a>
      </div>
    </header>
    <div class="media-feature" id="feature-view">
      ${data.groups.map(group => `<section class="work-group"><h2>${safe(group.title)}</h2>
        <div class="featured-stack">${group.cases.map(featuredCard).join("")}</div>
      </section>`).join("")}
    </div>
    <section class="media-archive" id="archive-view" hidden aria-label="更多作品">
      <div class="rope">${data.archives.map(folderCard).join("")}</div>
    </section>
  </main>`;
}

function gallery(images, className = "") {
  if (!images?.length) return "";
  return `<div class="gallery ${className}">${images.map(({src,label}, index) => `<figure style="--item:${index};--angle:${((index%3)-1)*12}deg">
    <button class="picture" type="button" data-photo="${path(src)}" data-caption="${safe(label)}" aria-label="${safe("放大 "+label)}" aria-haspopup="dialog">
      ${image(src,label)}
    </button>${label ? `<figcaption>${safe(label)}</figcaption>` : ""}
  </figure>`).join("")}</div>`;
}

function external(links) {
  if (!links?.length) return "";
  return `<div class="project-links">${links.map(([label,href]) =>
    `<a href="${safe(new URL(href).href)}" target="_blank" rel="noopener noreferrer">${safe(label)}</a>`).join("")}</div>`;
}

function graduationEpisodes(episodes) {
  return `<div class="episode-grid">${episodes.map((item,index) => `<section class="episode">
    <p class="section-label">${index === 0 ? "劳动合同篇" : "医保篇"}</p>
    <h2>${safe(item.title)}</h2>
    ${gallery(item.images,"episode-gallery")}${external(item.links)}
  </section>`).join("")}</div>`;
}


function videoPlayer(work, label = work.title, preload = "none") {
  return `<video controls playsinline preload="${preload}" poster="${path(work.cover)}" aria-label="${safe(label)}">
    <source src="${path(work.media)}" type="video/mp4">
    <a href="${path(work.media)}">打开视频</a>
  </video>`;
}

function detail() {
  const id = page.slice(5);
  const work = data.cases[id];
  if (!work) return `<main class="stage-scroll detail" id="main"><h1>找不到作品</h1><a href="${path("media.html")}">返回新媒体作品</a></main>`;
  return `<main class="stage-scroll detail detail-${id}" id="main">
    <a class="back-link" href="${path("media.html")}">返回新媒体作品</a>
    <div class="project-detail ${work.media ? "has-video" : ""}">
      <header class="project-head">
        <p class="section-label">${safe(work.category)}</p>
        <h1>${safe(work.title)}</h1>
        ${work.subtitle ? `<p class="project-subtitle">${safe(work.subtitle)}</p>` : ""}
        <p class="project-context">${safe(work.context)}</p>
        <p class="work-tags">${work.tags.map(tag => `<span>${safe(tag)}</span>`).join("")}</p>
        ${external(work.links)}
      </header>
      ${work.media ? `<figure class="video-area">
        ${videoPlayer(work)}
      </figure>` : ""}
      ${work.episodes ? graduationEpisodes(work.episodes) : ""}
    </div>
    ${gallery(work.images,"result-gallery")}
  </main>`;
}


const isVisualCase = page.startsWith("visual-");

function visual() {
  const projects = Object.entries(data.visual.cases).map(([id, work]) =>
    `<a class="visual-card visual-card-${id}" href="${path("visual/"+id+".html")}">
      <div class="visual-cover">${image(work.cover, "", "", true)}</div>
      <div class="visual-caption">
        <div><span>${safe(work.type)}</span><h2>${safe(work.title)}</h2></div>
        <span class="archive-arrow" aria-hidden="true">↗</span>
      </div>
    </a>`).join("");
  return `<main class="stage-scroll visual-page" id="main">
    <header class="chapter-heading">
      <h1>AI 辅助交互与视觉创作</h1>
      <a class="edition-link" href="#more-visual">更多作品 ↓</a>
    </header>
    <div class="visual-grid">${projects}</div>
    <section class="visual-more" id="more-visual" tabindex="-1">
      <h2>更多作品</h2>
      ${gallery(data.visual.extra, "visual-strip")}
      <a class="edition-link" href="${path("course.html")}">下一章 · 数字课程设计与制作 →</a>
    </section>
  </main>`;
}


function visualCase() {
  const work = data.visual.cases[page.slice(7)];
  const archiveLink = `<a class="back-link" href="${path("visual.html")}">← 交互与视觉作品</a>`;
  if (!work) return `<main class="stage-scroll visual-case" id="main">${archiveLink}<h1>找不到作品</h1></main>`;
  const artwork = work.media
    ? `<div class="visual-motion">
        <figure class="case-demo">
          ${videoPlayer(work, work.title+"交互演示", "metadata")}
          <figcaption>交互演示</figcaption>
        </figure>
        ${gallery(work.images, "overlap-gallery visual-art")}
      </div>`
    : gallery([{src:work.cover, label:work.title}, ...(work.images || [])], "overlap-gallery visual-art");
  return `<main class="stage-scroll visual-case" id="main">
    ${archiveLink}
    <div class="visual-spread">
      <header class="visual-note">
        <p class="section-label">${safe(work.type)}</p>
        <h1>${safe(work.title)}</h1>
        <p>${safe(work.copy)}</p>
        ${work.demo ? `<a class="blue-button" href="${path(work.demo)}" target="_blank" rel="noopener">体验交互网页 ↗</a>` : ""}
      </header>
      ${artwork}
    </div>
  </main>`;
}

function course() {
  const work = data.course;
  return `<main class="stage-scroll course-page" id="main">
    <header class="chapter-heading">
      <h1>数字课程设计与制作</h1>
      <p class="edition-link">${safe(work.organization)}</p>
    </header>
    <div class="course-spread">
      <section class="course-board" aria-label="儿科学课程成果">
        <div class="course-tabs" role="group" aria-label="切换课程截图">
          ${work.images.map(({label}, index) => `<button type="button" data-course-image="${index}" aria-pressed="${index === 0}">${safe(label)}</button>`).join("")}
        </div>
        <div id="course-image" aria-live="polite">${gallery(work.images.slice(0,1), "course-feature")}</div>
      </section>
      <section class="course-note">
        <h2>以${safe(work.title)}为例</h2>
        <p>${safe(work.copy)}</p>
        <div class="course-skills">
          <h3>Skill 说明摘页</h3>
          ${gallery(work.skills, "course-excerpts")}
        </div>
      </section>
    </div>
  </main>`;
}

function selectCourseImage(button) {
  const current = data.course.images[Number(button.dataset.courseImage)];
  if (!current) return;
  for (const tab of document.querySelectorAll("[data-course-image]")) {
    tab.setAttribute("aria-pressed", String(tab === button));
  }
  const imageHolder = document.querySelector("#course-image");
  imageHolder.innerHTML = gallery([current], "course-feature");
}

const renderPage = {entry,contents,about:profile,media,visual,course}[page] || (isVisualCase ? visualCase : detail);
app.innerHTML = `<div class="stage stage-${isVisualCase?"visual-detail":isCase?"detail":page}">${page==="entry"?"":navigation()}${renderPage()}</div>
  <dialog class="archive-dialog" id="archive-dialog" aria-labelledby="archive-title">
    <div class="dialog-head"><h2 id="archive-title"></h2><button class="plain-button" type="button" data-close>合上文件</button></div>
    <div class="archive-inside" id="archive-inside"></div>
  </dialog>
  <dialog class="photo-dialog" id="photo-dialog" aria-label="图片预览">
    <form method="dialog" class="photo-close"><button class="plain-button">关闭图片</button></form>
    <figure><img id="photo-large" alt=""><figcaption id="photo-label"></figcaption></figure>
  </dialog>`;

const archive = document.querySelector("#archive-dialog");
const photo = document.querySelector("#photo-dialog");


function archiveProjects(projects) {
  return `<div class="archive-projects">${projects.map(project => `<section class="archive-project">
    <h3>${safe(project.title)}</h3>
    <p>${safe(project.plan)}</p>
    ${gallery(project.images, "node-gallery")}
    ${external(project.links)}
  </section>`).join("")}</div>`;
}

function archiveContent(item) {
  if (item.projects) return archiveProjects(item.projects);
  const description = `<div class="archive-description">
    <p>${safe(item.copy)}</p>
    ${item.plan ? `<div class="plan">${item.media ? "" : "<h3>策划摘选</h3>"}<p>${safe(item.plan)}</p></div>` : ""}
    ${external(item.links)}
  </div>`;
  const content = item.media
    ? `<figure class="archive-player">${videoPlayer(item, item.title, "metadata")}</figure>`
    : gallery(item.images, item.overlap ? "overlap-gallery weibo-stack" : "fan-gallery");
  return description + content;
}

archive.addEventListener("close", () => {
  archive.querySelector("video")?.pause();
});

function showArchive(index) {
  const item = data.archives[index];
  if (!item) return;
  archive.querySelector("#archive-title").textContent = item.title;
  const inside = archive.querySelector("#archive-inside");
  inside.innerHTML = archiveContent(item);
  archive.showModal();
  inside.scrollTop = 0;
  const fan = inside.querySelector(".fan-gallery");
  if (!fan) return;
  const bounds = fan.getBoundingClientRect();
  const originX = bounds.x + bounds.width/2;
  const originY = bounds.y + Math.min(100,bounds.height/2);
  for (const figure of fan.querySelectorAll("figure")) {
    const box = figure.getBoundingClientRect();
    figure.style.setProperty("--shift-x", (originX-box.x-box.width/2)+"px");
    figure.style.setProperty("--shift-y", (originY-box.y-box.height/2)+"px");
  }
  fan.classList.add("fan-open");
}

function selectMediaView() {
  const showArchive = location.hash.toLowerCase() === "#"+encodeURIComponent("更多作品").toLowerCase() || location.hash === "#更多作品";
  document.querySelector("#feature-view").hidden = showArchive;
  document.querySelector("#archive-view").hidden = !showArchive;
  for (const control of document.querySelectorAll("[data-view]")) {
    if ((control.dataset.view === "archive") === showArchive) control.setAttribute("aria-current","true");
    else control.removeAttribute("aria-current");
  }
  document.querySelector(".media").scrollTop = 0;
}
if (page === "media") {
  selectMediaView();
  window.addEventListener("hashchange",selectMediaView);
}

app.addEventListener("click",event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.hasAttribute("data-course-image")) {
    selectCourseImage(button);
  } else if (button.hasAttribute("data-archive")) {
    showArchive(Number(button.dataset.archive));
  } else if (button.hasAttribute("data-close")) {
    button.closest("dialog").close();
  } else if (button.hasAttribute("data-photo")) {
    const preview = photo.querySelector("#photo-large");
    preview.src = button.dataset.photo;
    preview.alt = button.dataset.caption;
    photo.querySelector("#photo-label").textContent = button.dataset.caption;
    photo.showModal();
  }
});

function addPaperGrain() {
  const texture = document.createElement("canvas");
  texture.width = texture.height = 112;
  const ctx = texture.getContext("2d");
  const grains = ctx.createImageData(texture.width,texture.height);
  let seed = 1948;
  for(let index = 0; index < grains.data.length; index += 4) {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    grains.data[index] = grains.data[index+1] = grains.data[index+2] = 55;
    grains.data[index+3] = (seed >>> 25) % 28;
  }
  ctx.putImageData(grains,0,0);
  document.documentElement.style.setProperty("--grain",'url("'+texture.toDataURL()+'")');
}
addPaperGrain();

function paintCoverInk() {
  const canvas = document.querySelector(".cover-ink");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.strokeStyle = "#194576";
  ctx.lineWidth = 15;
  ctx.stroke(new Path2D("M 966 556 C 1293 245 1455 155 1503 230 C 1562 335 1397 536 1250 615 C 1117 686 988 700 1054 644 C 1195 521 1506 543 1498 657 C 1487 798 1214 852 1171 757"));
  ctx.strokeStyle = "#38638d";
  ctx.lineWidth = 3;
  ctx.stroke(new Path2D("M 898 682 C 846 712 801 715 758 708 M 906 696 C 872 719 852 727 826 729"));
}
paintCoverInk();
