// sample data (replace with real backend later)
const courses = [
  { id:1, title:'مبادئ البرمجة بلغة بايثون', category:'programming', level:'beginner', desc:'مقدمة عملية خطوة بخطوة', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl0Zn5PrjFVdxKrZmSytBptJJ3o72NXjVQTg&s' },
  { id:2, title:'تطوير واجهات UI', category:'design', level:'intermediate', desc:'تصميم واجهات جذابة', img:'https://www.jeeviacademy.com/wp-content/uploads/2022/07/UIUX-DESIGN-TUTORIAL.jpg' },
  { id:3, title:'زيادة الإنتاجية', category:'productivity', level:'beginner', desc:'أدوات ونصائح يومية', img:'https://modo3.com/thumbs/fit630x300/269175/1692602853/%D8%AF%D9%88%D8%B1_%D8%A7%D9%84%D8%AA%D9%83%D9%86%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7_%D9%81%D9%8A_%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9_%D8%A7%D9%84%D8%A5%D9%86%D8%AA%D8%A7%D8%AC_%D9%88%D8%A7%D9%84%D8%B9%D9%85%D9%84%D9%8A%D8%A7%D8%AA.jpg' },
  { id:4, title:'جافاسكربت عملي', category:'programming', level:'intermediate', desc:'DOM وAPIs وAsync', img:'https://harmash.com/posts/73/ab5cabda-d909-496c-b65d-ab530b44554b_%D9%85%D8%B5%D8%A7%D8%AF%D8%B1%20%D8%AA%D8%B9%D9%84%D9%85%20%D8%AC%D8%A7%D9%81%D8%A7%20%D8%B3%D9%83%D8%B1%D9%8A%D8%A8%D8%AA.png' },
  { id:5, title:'تصميم لوجو احترافي', category:'design', level:'advanced', desc:'مبادئ وشغف التصميم', img:'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhgs0hMKlUltLHvKYMwvt6wh9U2iXCRPm90LMMuo1cKvuYA7kxjqOljqXYrkoUdrqvKkwYJRniUdDhAOurHrVXqS1I61yfc-unNYZOy-omrO1QjKrvEVS8EyI_QTKUd0lw-BekEVatzaga5xLiK9W3iR7sXEne0jOXXavfnfW5_DGXQo4TN8KPvUGVjHg/w640-h320-rw/%D8%AA%D8%B5%D9%85%D9%8A%D9%85-%D9%84%D9%88%D8%AC%D9%88-%D9%85%D8%AC%D8%A7%D9%86%D9%8A-%D8%A7%D9%88%D9%86-%D9%84%D8%A7%D9%8A%D9%86.jpg' },
];

const coursesGrid = document.getElementById('coursesGrid')
const catFilter = document.getElementById('categoryFilter')
const levelFilter = document.getElementById('levelFilter')
const searchInput = document.getElementById('search')

// render function
function renderCourses(list) {
  coursesGrid.innerHTML = ''
  list.forEach(c=>{
    const el = document.createElement('article')
    el.className = 'card course'
    el.innerHTML = `
      <img src="${c.img}" alt="${c.title}">
      <div class="card-body">
        <h3>${c.title}</h3>
        <p style="color:var(--muted);font-size:.95rem">${c.desc}</p>
      </div>
      <div class="meta">
        <span class="badge">${c.level}</span>
        <span style="color:var(--muted)">${c.category}</span>
      </div>
    `
    coursesGrid.appendChild(el)
  })
}

// filters
function applyFilters(){
  const cat = catFilter.value
  const level = levelFilter.value
  const term = searchInput.value.trim().toLowerCase()

  const filtered = courses.filter(c=>{
    if(cat !== 'all' && c.category !== cat) return false
    if(level !== 'all' && c.level !== level) return false
    if(term && !(c.title.toLowerCase().includes(term) || c.desc.toLowerCase().includes(term))) return false
    return true
  })
  renderCourses(filtered)
}

// events
catFilter.addEventListener('change', applyFilters)
levelFilter.addEventListener('change', applyFilters)
searchInput.addEventListener('input', applyFilters)

// modal signup
const modal = document.getElementById('modal')
const openSign = document.getElementById('openSign')
const closeModal = document.getElementById('closeModal')
const signupForm = document.getElementById('signupForm')

openSign.addEventListener('click', ()=> modal.classList.remove('hidden'))
closeModal.addEventListener('click', ()=> modal.classList.add('hidden'))
modal.addEventListener('click', (e)=> { if(e.target === modal) modal.classList.add('hidden') })

signupForm.addEventListener('submit', e=>{
  e.preventDefault()
  const name = document.getElementById('name').value
  alert('تم تسجيل ' + name + ' (هذا مجرد نموذج ديمو)')
  signupForm.reset()
  modal.classList.add('hidden')
})

// initial render
renderCourses(courses)
function showSection(sectionId) {
  // اخفي كل السيكشنات
  var sections = document.querySelectorAll('.section');
  sections.forEach(function(section) {
    section.style.display = 'none';
  });

  // اظهر السيكشن المطلوب
  document.getElementById(sectionId).style.display = 'block';
}
