// ScrollPage prototype logic

// Data definitions
// Personas with id, name, description and feed array
const personas = [
  {
    id: 'professional',
    name: 'Professional',
    desc: 'Customer Success & IT professional: SaaS/PaaS, account management and process improvement.',
    feed: []
  },
  {
    id: 'personal',
    name: 'Personal',
    desc: 'Family man, Cowboys fan, car enthusiast (Supras & Porsche), foodie and traveller.',
    feed: []
  },
  {
    id: 'dj',
    name: 'ShuddaKnwn',
    desc: 'DJ and music lover mixing dubstep, house and open‑format sets. Six years behind the decks.',
    feed: []
  },
  {
    id: 'twhy',
    name: 'T‑Why',
    desc: 'Kid‑friendly tech guide teaching children about passwords, Wi‑Fi, scams and AI.',
    feed: []
  },
  {
    id: 'private',
    name: 'Private',
    desc: 'A pseudonymous persona for private thoughts and niche communities.',
    feed: []
  }
];

// Circles representing audience groups
const circles = ['Family', 'Close Friends', 'Professional', 'Music Fans', 'Public', 'Private'];

// Platforms list for checkboxes
const platforms = [
  { id: 'scroll', label: 'ScrollPage' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'x', label: 'X/Twitter' }
];

// Collection of all posts across personas (for major scroll)
const allPosts = [];

// Sample friend requests
let friendRequests = [
  { name: 'Jane Doe', tagline: 'Former colleague and project partner' },
  { name: 'Max Power', tagline: 'Local music promoter' },
  { name: 'Sarah K.', tagline: 'Old school friend and fellow traveller' },
  { name: 'DJ Bassline', tagline: 'Dubstep producer looking to collaborate' }
];

// State variables for carousels
let personaIndex = 0;
let feedIndex = 0;

// On page load initialise everything
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  populateSelects();
  generateInitialPosts();
  renderPersonaCarousel();
  renderFeedCarousel();
  renderPagesList();
  renderMajorPreview();
  renderMajorFull();
  renderFriendRequests();
  renderLatestActivity();
  attachEventHandlers();
});

// Populate selects and platform checkboxes
function populateSelects() {
  const personaSelect = document.getElementById('postPersonaSelect');
  const circleSelect = document.getElementById('postCircleSelect');
  const platformsContainer = document.getElementById('platformsContainer');
  // Personas
  personas.forEach(p => {
    const option = document.createElement('option');
    option.value = p.id;
    option.textContent = p.name;
    personaSelect.appendChild(option);
  });
  // Circles
  circles.forEach(c => {
    const option = document.createElement('option');
    option.value = c;
    option.textContent = c;
    circleSelect.appendChild(option);
  });
  // Platforms checkboxes
  platforms.forEach(pl => {
    const wrapper = document.createElement('label');
    wrapper.className = 'platform-checkbox';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = pl.id;
    checkbox.checked = pl.id === 'scroll'; // default to ScrollPage selected
    const span = document.createElement('span');
    span.textContent = pl.label;
    wrapper.appendChild(checkbox);
    wrapper.appendChild(span);
    platformsContainer.appendChild(wrapper);
  });
}

// Generate some initial posts for demonstration
function generateInitialPosts() {
  const now = new Date();
  // Example posts for each persona
  addPost('professional', 'Public', ['scroll', 'linkedin'], 'Excited to share that I successfully managed a multimillion dollar account, delivering record customer satisfaction and learning advanced ServiceNow workflows!');
  addPost('personal', 'Family', ['scroll'], 'Spent the weekend at a cabin with the family. Go Cowboys!');
  addPost('dj', 'Music Fans', ['scroll', 'instagram'], 'Had an amazing time opening at the local festival last night. Thanks to everyone who came out and danced! New mix dropping soon.');
  addPost('twhy', 'Public', ['scroll', 'youtube'], 'Teaching kids about why passwords matter in my latest T‑Why video. Remember: Pause, ask why and ask an adult!');
  addPost('private', 'Private', ['scroll'], 'Thinking about my next big idea. Keeping this one under wraps for now.');
}

// Add a post to the appropriate structures
function addPost(personaId, circle, platformsSelected, content) {
  const persona = personas.find(p => p.id === personaId);
  if (!persona) return;
  const post = {
    id: Date.now() + Math.random().toString(36).substr(2, 5),
    personaId,
    personaName: persona.name,
    circle,
    platforms: platformsSelected,
    content,
    timestamp: new Date().toLocaleString()
  };
  persona.feed.unshift(post);
  allPosts.unshift(post);
}

// Render persona carousel (5 visible at a time)
function renderPersonaCarousel() {
  const container = document.getElementById('personaContainer');
  container.innerHTML = '';
  const visible = personas.slice(personaIndex, personaIndex + 5);
  visible.forEach(p => {
    const card = document.createElement('div');
    card.className = 'persona-card';
    const avatar = document.createElement('div');
    avatar.className = 'persona-avatar';
    avatar.style.backgroundColor = stringToColour(p.name);
    avatar.textContent = p.name.charAt(0);
    const name = document.createElement('div');
    name.className = 'persona-name';
    name.textContent = p.name;
    const desc = document.createElement('div');
    desc.className = 'persona-desc';
    desc.textContent = p.desc;
    card.appendChild(avatar);
    card.appendChild(name);
    card.appendChild(desc);
    container.appendChild(card);
  });
  // disable/enable buttons accordingly
  document.getElementById('prevPersona').disabled = personaIndex === 0;
  document.getElementById('nextPersona').disabled = personaIndex + 5 >= personas.length;
}

// Render top feeds carousel (5 visible) – each feed card shows latest posts from a persona
function renderFeedCarousel() {
  const container = document.getElementById('feedContainer');
  container.innerHTML = '';
  const personaFeeds = personas.map(p => ({ name: p.name, feed: p.feed }));
  const visible = personaFeeds.slice(feedIndex, feedIndex + 5);
  visible.forEach(feed => {
    const card = document.createElement('div');
    card.className = 'feed-card';
    const title = document.createElement('h4');
    title.textContent = feed.name + ' Feed';
    card.appendChild(title);
    // Show up to two posts
    if (feed.feed.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'No posts yet';
      card.appendChild(empty);
    } else {
      feed.feed.slice(0, 2).forEach(p => {
        const ptext = document.createElement('p');
        ptext.textContent = truncate(p.content, 80);
        card.appendChild(ptext);
      });
    }
    container.appendChild(card);
  });
  // disable/enable buttons accordingly
  document.getElementById('prevFeed').disabled = feedIndex === 0;
  document.getElementById('nextFeed').disabled = feedIndex + 5 >= personaFeeds.length;
}

// Render pages list (My Pages) with persona details and feed preview
function renderPagesList() {
  const list = document.getElementById('pagesList');
  list.innerHTML = '';
  personas.forEach(p => {
    const card = document.createElement('div');
    card.className = 'page-card';
    const title = document.createElement('h4');
    title.textContent = p.name;
    const desc = document.createElement('p');
    desc.textContent = p.desc;
    card.appendChild(title);
    card.appendChild(desc);
    // List last two posts
    if (p.feed.length > 0) {
      p.feed.slice(0, 2).forEach(post => {
        const postEl = document.createElement('p');
        postEl.textContent = '• ' + truncate(post.content, 100);
        card.appendChild(postEl);
      });
    } else {
      const none = document.createElement('p');
      none.textContent = 'No posts yet';
      card.appendChild(none);
    }
    list.appendChild(card);
  });
}

// Render major scroll preview (right column on hub) – show latest 4 posts
function renderMajorPreview() {
  const container = document.getElementById('majorPreviewList');
  container.innerHTML = '';
  allPosts.slice(0, 4).forEach(post => {
    const wrapper = document.createElement('div');
    wrapper.className = 'post';
    const title = document.createElement('h4');
    title.textContent = post.personaName + ' (' + post.circle + ')';
    const body = document.createElement('p');
    body.textContent = truncate(post.content, 100);
    wrapper.appendChild(title);
    wrapper.appendChild(body);
    container.appendChild(wrapper);
  });
}

// Render major scroll full page – show all posts
function renderMajorFull() {
  const container = document.getElementById('majorFullList');
  container.innerHTML = '';
  allPosts.forEach(post => {
    const wrapper = document.createElement('div');
    wrapper.className = 'post';
    const title = document.createElement('h4');
    title.textContent = post.personaName + ' (' + post.circle + ')';
    const timestamp = document.createElement('p');
    timestamp.textContent = post.timestamp;
    timestamp.style.fontSize = '0.7rem';
    timestamp.style.color = '#777';
    const body = document.createElement('p');
    body.textContent = post.content;
    wrapper.appendChild(title);
    wrapper.appendChild(timestamp);
    wrapper.appendChild(body);
    container.appendChild(wrapper);
  });
}

// Render friend requests in circles page
function renderFriendRequests() {
  const container = document.getElementById('friendRequests');
  container.innerHTML = '';
  if (friendRequests.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'No new requests.';
    container.appendChild(empty);
    return;
  }
  friendRequests.forEach((req, idx) => {
    const card = document.createElement('div');
    card.className = 'request-card';
    // info
    const info = document.createElement('div');
    info.className = 'request-info';
    const name = document.createElement('h4');
    name.textContent = req.name;
    const tagline = document.createElement('p');
    tagline.textContent = req.tagline;
    info.appendChild(name);
    info.appendChild(tagline);
    // actions
    const actions = document.createElement('div');
    actions.className = 'request-actions';
    const select = document.createElement('select');
    circles.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      select.appendChild(opt);
    });
    const assignBtn = document.createElement('button');
    assignBtn.textContent = 'Assign';
    assignBtn.addEventListener('click', () => {
      // assign and remove request
      const chosen = select.value;
      // here we could store mapping; for now just log
      alert(`${req.name} assigned to ${chosen} circle.`);
      friendRequests = friendRequests.filter((_, i) => i !== idx);
      renderFriendRequests();
    });
    actions.appendChild(select);
    actions.appendChild(assignBtn);
    card.appendChild(info);
    card.appendChild(actions);
    container.appendChild(card);
  });
}

// Render latest activity (show posts from current session, limited)
function renderLatestActivity() {
  const container = document.getElementById('latestActivityList');
  container.innerHTML = '';
  // Show up to 5 most recent posts
  allPosts.slice(0, 5).forEach(post => {
    const entry = document.createElement('p');
    entry.textContent = `${post.personaName}: ` + truncate(post.content, 80);
    container.appendChild(entry);
  });
}

// Set up navigation link behaviour
function setupNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', ev => {
      ev.preventDefault();
      const target = link.getAttribute('data-page');
      showPage(target);
      // highlight active link
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
  // initial page
  showPage('hubPage');
}

// Show the given page id and hide others
function showPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(pg => {
    pg.classList.add('hidden');
    if (pg.id === pageId) {
      pg.classList.remove('hidden');
    }
  });
  // update major full list when navigating to major page
  if (pageId === 'majorPage') {
    renderMajorFull();
  }
}

// Attach event handlers for interactive controls
function attachEventHandlers() {
  document.getElementById('prevPersona').addEventListener('click', () => {
    if (personaIndex > 0) {
      personaIndex--;
      renderPersonaCarousel();
    }
  });
  document.getElementById('nextPersona').addEventListener('click', () => {
    if (personaIndex + 5 < personas.length) {
      personaIndex++;
      renderPersonaCarousel();
    }
  });
  document.getElementById('prevFeed').addEventListener('click', () => {
    if (feedIndex > 0) {
      feedIndex--;
      renderFeedCarousel();
    }
  });
  document.getElementById('nextFeed').addEventListener('click', () => {
    if (feedIndex + 5 < personas.length) {
      feedIndex++;
      renderFeedCarousel();
    }
  });
  document.getElementById('publishBtn').addEventListener('click', publishPost);
  document.getElementById('postContent').addEventListener('input', updateVibeCoach);
}

// Publish a new post from composer
function publishPost() {
  const content = document.getElementById('postContent').value.trim();
  const personaId = document.getElementById('postPersonaSelect').value;
  const circle = document.getElementById('postCircleSelect').value;
  const platformCheckboxes = document.querySelectorAll('#platformsContainer input[type="checkbox"]');
  const selectedPlatforms = [];
  platformCheckboxes.forEach(cb => {
    if (cb.checked) selectedPlatforms.push(cb.value);
  });
  if (!content) {
    alert('Please write something before publishing.');
    return;
  }
  if (!personaId) {
    alert('Please choose a persona.');
    return;
  }
  if (!circle) {
    alert('Please select an audience circle.');
    return;
  }
  if (selectedPlatforms.length === 0) {
    alert('Please select at least one platform.');
    return;
  }
  addPost(personaId, circle, selectedPlatforms, content);
  // Clear composer
  document.getElementById('postContent').value = '';
  document.getElementById('postPersonaSelect').selectedIndex = 0;
  document.getElementById('postCircleSelect').selectedIndex = 0;
  // Reset platform selections except ScrollPage
  const checkboxes = document.querySelectorAll('#platformsContainer input[type="checkbox"]');
  checkboxes.forEach(cb => {
    cb.checked = cb.value === 'scroll';
  });
  // Re-render feeds and activity
  renderFeedCarousel();
  renderPagesList();
  renderMajorPreview();
  renderMajorFull();
  renderLatestActivity();
  // Provide positive feedback
  alert('Your post has been published successfully.');
}

// Update vibe coach suggestions based on content
function updateVibeCoach() {
  const content = document.getElementById('postContent').value.toLowerCase();
  const message = document.getElementById('vibeMessage');
  if (content.length === 0) {
    message.textContent = 'Start typing above and I\'ll offer suggestions…';
    return;
  }
  // Basic keyword analysis
  if (/(family|kids|wife|daughter|baby)/.test(content)) {
    message.textContent = 'This feels personal – consider sharing with the Family or Close Friends circle.';
  } else if (/(customer|client|project|account|support|process|roadmap)/.test(content)) {
    message.textContent = 'Sounds professional – your Professional persona and LinkedIn audience may be the best fit.';
  } else if (/(music|dj|mix|drop|festival|set|party|club)/.test(content)) {
    message.textContent = 'Music vibes detected! Try posting as ShuddaKnwn to your Music Fans circle.';
  } else if (/(kids|password|wifi|ai|scam|safe|cyber)/.test(content)) {
    message.textContent = 'Great educational content – T‑Why and your Public circle will appreciate it.';
  } else if (content.length > 160) {
    message.textContent = 'Your post is long; consider summarising for micro‑formats or splitting into threads.';
  } else {
    message.textContent = 'Looking good! Choose your audience and platforms when ready.';
  }
}

// Helper: truncate string with ellipsis
function truncate(str, length) {
  return str.length > length ? str.slice(0, length - 3) + '…' : str;
}

// Helper: generate pastel colour from string
function stringToColour(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  let colour = '#';
  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xFF;
    colour += ('00' + ((value + 200) % 256).toString(16)).substr(-2);
  }
  return colour;
}