const data = window.portfolio || {};
const node = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
};
function empty(parent, title, description) {
  const box = node('div', 'empty-state');
  box.append(node('span', 'empty-mark', '+'), node('h3', '', title), node('p', '', description));
  parent.append(box);
}
document.querySelector('#intro').textContent = data.intro || 'A space for my work.';
document.querySelector('#year').textContent = new Date().getFullYear();
if (data.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
  const link = document.querySelector('#email-link');
  link.href = `mailto:${data.email}`;
  link.hidden = false;
}
const experiences = document.querySelector('#experience-list');
(data.experience || []).forEach(item => {
  const article = node('article', 'experience-row');
  article.append(node('p', 'period', item.period));
  const body = node('div');
  body.append(node('h3', '', item.role), node('p', 'organization', item.organization), node('p', 'description', item.description));
  article.append(body); experiences.append(article);
});
if (!experiences.children.length) empty(experiences, 'Experience, to come.', 'Professional roles and contributions will live here.');
const projects = document.querySelector('#project-list');
(data.projects || []).forEach(item => {
  const card = node('article', 'project-card');
  card.append(node('p', 'eyebrow', item.category), node('h3', '', item.title), node('p', 'description', item.description));
  const tags = node('div', 'tags');
  (item.tags || []).forEach(tag => tags.append(node('span', '', tag)));
  card.append(tags);
  try {
    const url = new URL(item.url);
    if (['https:', 'http:'].includes(url.protocol)) {
      const link = node('a', 'project-link', 'View project');
      link.href = url.href; link.target = '_blank'; link.rel = 'noopener noreferrer'; card.append(link);
    }
  } catch (_) { /* No link is shown when the URL is empty or invalid. */ }
  projects.append(card);
});
if (!projects.children.length) empty(projects, 'A place for what I build.', 'Project case studies, code, and discoveries will appear here.');
const artworks = document.querySelector('#art-list');
const dialog = document.querySelector('#art-dialog');
(data.artworks || []).forEach(item => {
  const figure = node('figure', 'artwork');
  const button = node('button', 'art-button');
  button.type = 'button'; button.setAttribute('aria-label', `View ${item.title}`);
  const image = node('img'); image.src = item.image; image.alt = item.alt || item.title;
  image.loading = 'lazy'; image.decoding = 'async';
  button.append(image);
  const caption = node('figcaption'); caption.append(node('h3', '', item.title), node('p', '', item.medium));
  figure.append(button, caption); artworks.append(figure);
  button.addEventListener('click', () => {
    const full = document.querySelector('#dialog-image'); full.src = item.image; full.alt = item.alt || item.title;
    document.querySelector('#dialog-title').textContent = item.title;
    document.querySelector('#dialog-description').textContent = item.description || '';
    dialog.showModal();
  });
});
if (!artworks.children.length) {
  empty(artworks, 'The gallery is taking shape.', 'Artworks and creative explorations will be collected here.');
}
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r=dialog.getBoundingClientRect(); if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close(); } });
