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

function bindCard(card){ card.querySelector('.remove').onclick=()=>{card.remove(); renderResume()}; card.addEventListener('input', renderResume); }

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

  const expHtml = $$('#exp_list .card').map(x=>`
    <div class="entry"><div><div class="employer">${x.querySelector('.exp_title').value || "Software Engineering Intern"} – ${x.querySelector('.exp_company').value || "Goldman Sachs"}</div>
    ${buildList(nl2arr(x.querySelector('.exp_bullets').value || "Worked on scalable backend systems.\nImproved API efficiency by 20%."))}</div>
    <div class="right">${x.querySelector('.exp_meta').value || "May 2024 – July 2024, Bengaluru"}</div></div>`).join('');

  const projHtml = $$('#proj_list .card').map(x=>`
    <div class="entry"><div><div class="employer">${x.querySelector('.prj_title').value || "Resume Builder"} | <span class="title">${x.querySelector('.prj_stack').value || "HTML, CSS, JavaScript"}</span></div>
    ${buildList(nl2arr(x.querySelector('.prj_bullets').value || "Developed a live resume builder web app.\nIntegrated export-to-PDF functionality."))}</div>
    <div class="right">${x.querySelector('.prj_meta').value || "2023"}</div></div>`).join('');

  const certHtml = $$('#cert_list .card').map(c=>`
    <li><b>${c.querySelector('.cert_title').value || "Data Structures & Algorithms"}</b> – ${c.querySelector('.cert_org').value || "Coursera"} ${c.querySelector('.cert_when').value || "2023"} ${c.querySelector('.cert_desc').value || ""}</li>`).join('');

  const achievements = nl2arr($('#achievements').value || "ICPC Regional Participant\nHackathon Winner").map(a=>`<li>${a}</li>`).join('');

  $('#paper').innerHTML = `
    <h1 class="name">${H.name}</h1>
    <p class="subline">${H.location}</p>
    <div class="links">${H.phone} | ${H.email} | ${H.github} | ${H.linkedin} | ${H.portfolio}</div>

    <section class="sec"><h3>Education</h3>
      <div class="entry"><div><div class="employer">${E.institute}</div><div class="title">${E.degree}</div><div>${E.gpa}</div></div>
      <div class="right">${E.dates}<br/>${E.location}</div></div>
    </section>

    <section class="sec"><h3>Work Experience</h3>${expHtml}</section>
    <section class="sec"><h3>Projects</h3>${projHtml}</section>
    <section class="sec"><h3>Achievements</h3><ul class="bul">${achievements}</ul></section>
    <section class="sec"><h3>Certifications</h3><ul class="bul">${certHtml}</ul></section>
  `;
}


$('#add_exp').onclick=addExp;
$('#add_proj').onclick=addProj;
$('#add_cert').onclick=addCert;
$('#refresh').onclick=renderResume;
$('#download').onclick=()=>window.print();
$$('#editor input, #editor textarea').forEach(el=>el.addEventListener('input', renderResume));


addExp(); addProj(); addCert();
renderResume();
