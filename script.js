const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));
const nl2arr = v => v.split(/\n/).map(s => s.trim()).filter(Boolean);

function expTemplate(i){
  return `<div class="card"><div class="head"><strong>Experience #${i+1}</strong><button class="remove">Remove</button></div>
    <label>Company</label><input class="exp_company"/>
    <label>Role</label><input class="exp_title"/>
    <label>Meta (Dates / Location)</label><input class="exp_meta"/>
    <label>Bullets</label><textarea class="exp_bullets"></textarea></div>`;
}
function projTemplate(i){
  return `<div class="card"><div class="head"><strong>Project #${i+1}</strong><button class="remove">Remove</button></div>
    <label>Project Title</label><input class="prj_title"/>
    <label>Tech Stack</label><input class="prj_stack"/>
    <label>Dates</label><input class="prj_meta"/>
    <label>Bullets</label><textarea class="prj_bullets"></textarea></div>`;
}
function certTemplate(i){
  return `<div class="card"><div class="head"><strong>Certification #${i+1}</strong><button class="remove">Remove</button></div>
    <label>Title</label><input class="cert_title"/>
    <label>Organization</label><input class="cert_org"/>
    <label>Date</label><input class="cert_when"/>
    <label>Description</label><textarea class="cert_desc"></textarea></div>`;
}

function addExp(){ const list=$('#exp_list'); list.insertAdjacentHTML('beforeend', expTemplate(list.children.length)); bindCard(list.lastElementChild); }
function addProj(){ const list=$('#proj_list'); list.insertAdjacentHTML('beforeend', projTemplate(list.children.length)); bindCard(list.lastElementChild); }
function addCert(){ const list=$('#cert_list'); list.insertAdjacentHTML('beforeend', certTemplate(list.children.length)); bindCard(list.lastElementChild); }

function bindCard(card){
  card.querySelector('.remove').onclick=()=>{card.remove(); renderResume()};
  card.addEventListener('input', ()=>{
    card.dataset.touched = 'true';
    renderResume();
  });
}

function buildList(items){ return items.length?('<ul class="bul">'+items.map(s=>`<li>${s}</li>`).join('')+'</ul>'):''; }

function renderResume(){
  const H = {
    name: $('#name').value || "name",
    location: $('#location').value || "Patna, Bihar, India - 800001",
    phone: $('#phone').value || "+91 xxxxxxxxxx",
    email: $('#email').value || "name@gmail.com",
    github: $('#github').value || "github.com/name",
    linkedin: $('#linkedin').value || "linkedin.com/in/name",
    portfolio: $('#portfolio').value || "name.dev"
  };

  const E = {
    institute: $('#edu_institute').value || "Indian Institute of Technology, Patna",
    degree: $('#edu_degree').value || "Bachelor of Technology in Computer Science and Engineering",
    gpa: $('#edu_gpa').value || "CGPA: 8.34",
    dates: $('#edu_dates').value || "Dec 2021 – Present",
    location: $('#edu_location').value || "Patna, Bihar"
  };

  const expItems = $$('#exp_list .card').map(x=>{
    const title = x.querySelector('.exp_title') ? x.querySelector('.exp_title').value.trim() : '';
    const company = x.querySelector('.exp_company') ? x.querySelector('.exp_company').value.trim() : '';
    const meta = x.querySelector('.exp_meta') ? x.querySelector('.exp_meta').value.trim() : '';
    const bulletsVal = x.querySelector('.exp_bullets') ? x.querySelector('.exp_bullets').value.trim() : '';
    const touched = x.dataset.touched;

    const finalTitle = title || (!touched ? "Software Engineering Intern" : "");
    const finalCompany = company || (!touched ? "Goldman Sachs" : "");
    const finalMeta = meta || (!touched ? "May 2024 – July 2024, Bengaluru" : "");
    const bullets = bulletsVal ? nl2arr(bulletsVal) : (!touched ? ["Worked on scalable backend systems.", "Improved API efficiency by 20%."] : []);

    if(!finalTitle && !finalCompany && !bullets.length) return '';
    const header = [finalTitle, finalCompany].filter(Boolean).join(' – ');
    return `<div class="entry"><div><div class="employer">${header}</div>${buildList(bullets)}</div><div class="right">${finalMeta}</div></div>`;
  }).filter(Boolean);

  const expHtml = expItems.length ? `<section class="sec"><h3>Work Experience</h3>${expItems.join('')}</section>` : '';

  const projItems = $$('#proj_list .card').map(x=>{
    const title = x.querySelector('.prj_title') ? x.querySelector('.prj_title').value.trim() : '';
    const stack = x.querySelector('.prj_stack') ? x.querySelector('.prj_stack').value.trim() : '';
    const meta = x.querySelector('.prj_meta') ? x.querySelector('.prj_meta').value.trim() : '';
    const bulletsVal = x.querySelector('.prj_bullets') ? x.querySelector('.prj_bullets').value.trim() : '';
    const touched = x.dataset.touched;

    const finalTitle = title || (!touched ? "Resume Builder" : "");
    const finalStack = stack || (!touched ? "HTML, CSS, JavaScript" : "");
    const finalMeta = meta || (!touched ? "2023" : "");
    const bullets = bulletsVal ? nl2arr(bulletsVal) : (!touched ? ["Developed a live resume builder web app.", "Integrated export-to-PDF functionality."] : []);

    if(!finalTitle && !bullets.length) return '';
    const stackPart = finalStack ? ` | <span class="title">${finalStack}</span>` : '';
    return `<div class="entry"><div><div class="employer">${finalTitle}${stackPart}</div>${buildList(bullets)}</div><div class="right">${finalMeta}</div></div>`;
  }).filter(Boolean);

  const projHtml = projItems.length ? `<section class="sec"><h3>Projects</h3>${projItems.join('')}</section>` : '';

  const skillFields = [
    { id: 'sk_lang', label: 'Programming Languages', def: 'C++, Python, Java, JavaScript, SQL' },
    { id: 'sk_tools', label: 'Developer Tools', def: 'Git, GitHub, VS Code, Linux' },
    { id: 'sk_fw', label: 'Frameworks & Libraries', def: 'React, Node.js, Express' },
    { id: 'sk_db', label: 'Databases', def: 'PostgreSQL, MongoDB, MySQL' },
    { id: 'sk_soft', label: 'Soft Skills', def: 'Problem Solving, Leadership, Team Collaboration' },
    { id: 'sk_course', label: 'Coursework', def: 'Data Structures, Algorithms, DBMS, OS, Computer Networks' },
    { id: 'sk_interest', label: 'Areas of Interest', def: 'Web Development, System Design, Cloud Computing' }
  ];

  const anySkillTouched = skillFields.some(f => {
    const el = $(`#${f.id}`);
    return el && el.dataset.touched;
  });

  const skillsItems = skillFields.map(f => {
    const el = $(`#${f.id}`);
    if(!el) return null;
    const val = el.value.trim();
    if(val) return `<li><b>${f.label}:</b> ${val}</li>`;
    if(!anySkillTouched && f.def) return `<li><b>${f.label}:</b> ${f.def}</li>`;
    return null;
  }).filter(Boolean);

  const skillsHtml = skillsItems.length ? `<section class="sec"><h3>Technical Skills</h3><ul class="bul">${skillsItems.join('')}</ul></section>` : '';

  const achEl = $('#achievements');
  let achItems = [];
  if(achEl){
    const val = achEl.value.trim();
    if(val) achItems = nl2arr(val);
    else if(!achEl.dataset.touched) achItems = ["ICPC Regional Participant", "Hackathon Winner"];
  }
  const achHtml = achItems.length ? `<section class="sec"><h3>Achievements</h3><ul class="bul">${achItems.map(a=>`<li>${a}</li>`).join('')}</ul></section>` : '';

  const certItems = $$('#cert_list .card').map(c=>{
    const title = c.querySelector('.cert_title') ? c.querySelector('.cert_title').value.trim() : '';
    const org = c.querySelector('.cert_org') ? c.querySelector('.cert_org').value.trim() : '';
    const when = c.querySelector('.cert_when') ? c.querySelector('.cert_when').value.trim() : '';
    const desc = c.querySelector('.cert_desc') ? c.querySelector('.cert_desc').value.trim() : '';
    const touched = c.dataset.touched;

    const finalTitle = title || (!touched ? "Data Structures & Algorithms" : "");
    const finalOrg = org || (!touched ? "Coursera" : "");
    const finalWhen = when || (!touched ? "2023" : "");
    const finalDesc = desc;

    if(!finalTitle && !finalOrg) return '';
    const orgPart = finalOrg ? ` – ${finalOrg}` : '';
    const whenPart = finalWhen ? ` ${finalWhen}` : '';
    const descPart = finalDesc ? ` – ${finalDesc}` : '';
    return `<li><b>${finalTitle}</b>${orgPart}${whenPart}${descPart}</li>`;
  }).filter(Boolean);

  const certHtml = certItems.length ? `<section class="sec"><h3>Certifications</h3><ul class="bul">${certItems.join('')}</ul></section>` : '';

  // Position of Responsibility
  const porEl = $('#por_list');
  let porItems = [];
  if(porEl){
    const val = porEl.value.trim();
    if(val) porItems = nl2arr(val);
    else if(!porEl.dataset.touched) porItems = [
      "Club Lead – Coding Club, IIT Patna",
      "Student Coordinator – Training and Placement Cell"
    ];
  }
  const porHtml = porItems.length ? `<section class="sec"><h3>Position of Responsibility</h3><ul class="bul">${porItems.map(p=>`<li>${p}</li>`).join('')}</ul></section>` : '';

  const contactLinks = [H.phone, H.email, H.github, H.linkedin, H.portfolio].filter(Boolean).join(' | ');

  $('#paper').innerHTML = `
    <h1 class="name">${H.name}</h1>
    <p class="subline">${H.location}</p>
    <div class="links">${contactLinks}</div>

    <section class="sec"><h3>Education</h3>
      <div class="entry"><div><div class="employer">${E.institute}</div><div class="title">${E.degree}</div><div>${E.gpa}</div></div>
      <div class="right">${E.dates}<br/>${E.location}</div></div>
    </section>

    ${expHtml}
    ${projHtml}
    ${skillsHtml}
    ${achHtml}
    ${certHtml}
    ${porHtml}
  `;
}

$('#add_exp').onclick=addExp;
$('#add_proj').onclick=addProj;
$('#add_cert').onclick=addCert;
$('#refresh').onclick=renderResume;
$('#download').onclick=()=>window.print();

$$('#editor input, #editor textarea').forEach(el => {
  el.addEventListener('input', () => {
    el.dataset.touched = 'true';
    renderResume();
  });
});

addExp(); addProj(); addCert();
renderResume();
