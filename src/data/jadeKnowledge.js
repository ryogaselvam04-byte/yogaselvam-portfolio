import {
  profile, links, skillGroups, projects, experience, education, freelance, achievements, certificates,
} from './portfolio'

// ---------- helpers ----------
const norm = (s) =>
  ` ${String(s).toLowerCase().replace(/[^a-z0-9+#.\s]/g, ' ').replace(/\s+/g, ' ').trim()} `

const has = (q, word) => q.includes(` ${word} `)
const hasAny = (q, words) => words.some((w) => (w.includes(' ') ? q.includes(w) : has(q, w)))

const projectAliases = {
  jarvis: ['jarvis', 'voice assistant', 'desktop assistant'],
  'project-infinity': ['infinity', 'command center'],
  'ai-skin-care': ['skin', 'skincare', 'body care', 'face photo'],
  autosphere: ['autosphere', 'car booking', 'car'],
  weatherwise: ['weatherwise', 'weather'],
  'fake-review': ['fake review', 'review detection', 'fake'],
  bookhive: ['bookhive', 'book management', 'library', 'book'],
  fittrack: ['fittrack', 'fitness', 'fit track'],
  'gift-management': ['gift'],
  'plant-care': ['plant'],
  'disaster-mapping': ['disaster'],
  'notice-board': ['notice'],
  'mcq-practice': ['mcq', 'quiz', 'practice system'],
  'ip-radar': ['radar', 'ip tracker', 'ip radar'],
}

export const quickPrompts = [
  'Who is Yogaselvam?',
  'What are your best projects?',
  'What skills do you have?',
  'Tell me about freelancing',
  'How can I contact you?',
]

const list = (arr) => arr.join(', ')

const projectAnswer = (p) => ({
  text:
    `**${p.title}** (${p.subtitle}). ${p.description}\n\nBuilt with: ${list(p.stack)}.`,
  actions: [{ label: 'Open project page', to: `/project/${p.id}` }],
  chips: ['Show all projects', 'What skills do you have?'],
})

export function findProject(q) {
  for (const p of projects) {
    const aliases = projectAliases[p.id] || [p.title.toLowerCase()]
    if (aliases.some((a) => (a.includes(' ') ? q.includes(a) : has(q, a)))) return p
  }
  return null
}

// Compact text used as system prompt when a Gemini key is configured.
export function buildSystemPrompt() {
  const proj = projects
    .map((p) => `- ${p.title} (${p.subtitle}) [${p.category}] stack: ${list(p.stack)}. ${p.short}`)
    .join('\n')
  const skills = skillGroups.map((g) => `${g.title}: ${list(g.items)}`).join('\n')
  const exp = experience.map((e) => `${e.title} at ${e.place} (${e.period})`).join('; ')
  return `You are JADE, the friendly female AI assistant on ${profile.fullName}'s portfolio website.
Answer visitors' questions about Yogaselvam clearly in 1 to 4 short sentences, in simple English. If asked in Tanglish or Tamil, reply in the same style.
Only use the facts below. If something is not covered, say you are not sure and suggest contacting him at ${profile.email} or ${profile.phone}.
Never invent clients, prices, dates or links.

PROFILE: ${profile.fullName}, ${profile.title}. ${profile.bioThird} Location: ${profile.location}.
EDUCATION: ${education.map((e) => `${e.title}, ${e.place}, ${e.period}`).join('; ')}.
EXPERIENCE: ${exp}.
FREELANCE: ${freelance.brand} (${freelance.tagline}). ${freelance.introThird} Services: ${freelance.services.map((s) => s.title).join(', ')}.
SKILLS:\n${skills}
PROJECTS (${projects.length}):\n${proj}
ACHIEVEMENTS: ${achievements.join(' ')}
CERTIFICATES: ${certificates.filter((c) => c.group !== 'quiz').map((c) => `${c.title} (${c.issuer})`).join('; ')}
CONTACT: email ${profile.email}, phone ${profile.phone}, LinkedIn ${links.linkedin}, GitHub ${links.github}.`
}

// ---------- local brain ----------
export function localAnswer(query) {
  const q = norm(query)
  if (q.trim().length === 0) return null

  // greetings
  const wordCount = q.trim().split(' ').length
  if (wordCount <= 4 && hasAny(q, ['hi', 'hello', 'hey', 'vanakkam', 'hii', 'hiii', 'good morning', 'good evening', 'good afternoon'])) {
    return {
      text: `Hi, I am JADE, ${profile.name}'s portfolio assistant. Ask me about his projects, skills, freelance work or how to reach him.`,
      chips: ['What are your best projects?', 'What skills do you have?', 'How can I contact you?'],
    }
  }
  if (hasAny(q, ['thanks', 'thank you', 'thank u', 'nandri', 'super', 'awesome'])) {
    return { text: 'You are welcome! Anything else you would like to know about Yogaselvam?', chips: ['Tell me about freelancing', 'Download resume'] }
  }
  if (hasAny(q, ['bye', 'goodbye', 'see you', 'later'])) {
    return { text: 'Bye! If you want to work together, the Contact section is one scroll away.', actions: [{ label: 'Go to Contact', hash: 'contact' }] }
  }

  // about the bot
  if (hasAny(q, ['who are you', 'your name', 'what is jade', 'who is jade', 'jade'])) {
    return { text: `I am JADE, the AI assistant for ${profile.fullName}'s portfolio. I know his resume, all ${projects.length} projects and his freelance services, and I can read my answers out loud.` }
  }

  if (hasAny(q, ['certificate', 'certificates', 'certification', 'certifications', 'courses'])) {
    const top = certificates.filter((c) => c.group === 'course').slice(0, 5)
    return {
      text: `He has ${certificates.length} certificates covering courses, college awards and quizzes. Recent courses:\n${top.map((c) => `• ${c.title} (${c.issuer})`).join('\n')}`,
      actions: [{ label: 'See certificates', hash: 'certificates' }],
    }
  }

  // specific project
  const project = findProject(q)
  if (project && !hasAny(q, ['all projects', 'list projects', 'how many'])) return projectAnswer(project)

  // lists of projects
  if (hasAny(q, ['how many project', 'number of project', 'count'])) {
    return { text: `${profile.name} has built ${projects.length} projects across MEAN, MERN, Flask and Python, including ${projects.filter((p) => p.category === 'AI').length} with AI features.` }
  }
  if (hasAny(q, ['best project', 'top project', 'featured', 'favourite project', 'favorite project', 'proud', 'main project', 'major project'])) {
    const f = projects.filter((p) => p.featured)
    return {
      text: `His featured projects are:\n${f.map((p) => `• **${p.title}**: ${p.short}`).join('\n')}`,
      actions: [{ label: 'See projects', hash: 'projects' }],
      chips: ['Tell me about JARVIS', 'Tell me about AutoSphere'],
    }
  }
  if (hasAny(q, ['all project', 'list project', 'projects', 'project', 'portfolio', 'work', 'built', 'made'])) {
    return {
      text: `All ${projects.length} projects:\n${projects.map((p) => `• ${p.title}`).join('\n')}\n\nAsk about any one of them for details.`,
      actions: [{ label: 'See projects', hash: 'projects' }],
    }
  }

  // ai / voice specific
  if (hasAny(q, ['ai', 'artificial', 'gemini', 'ollama', 'machine learning', 'ml', 'chatbot', 'llm'])) {
    const ai = projects.filter((p) => p.category === 'AI' || p.stack.some((s) => /gemini|ollama|scikit/i.test(s)))
    return {
      text: `He adds AI to real products. Examples: ${list(ai.map((p) => p.title))}. He works with the Gemini API, local Ollama models, scikit-learn, Vosk and Piper for voice.`,
      chips: ['Tell me about JARVIS', 'Tell me about fake review detection'],
    }
  }

  // stacks
  if (hasAny(q, ['mean', 'mern', 'full stack', 'fullstack', 'full-stack', 'angular', 'mongodb', 'node', 'express'])) {
    return {
      text: 'He builds full-stack apps with the MEAN stack (MongoDB, Express, Angular, Node.js) and the MERN stack (with React), plus Flask for Python backends. Each includes REST APIs, authentication and MongoDB or MySQL.',
      chips: ['Tell me about AutoSphere', 'Tell me about BookHive'],
    }
  }

  // specific skill questions
  if (hasAny(q, ['python', 'java', 'javascript', 'react', 'html', 'css', 'tailwind', 'firebase', 'supabase', 'git', 'github'])) {
    const hit = skillGroups.filter((g) => g.items.some((i) => q.includes(` ${i.toLowerCase().split(' ')[0]} `)))
    if (hit.length) return { text: `Yes. That sits under ${list(hit.map((g) => g.title))}. Full list: ${list(skillGroups.flatMap((g) => g.items))}.` }
  }

  // skills
  if (hasAny(q, ['skill', 'skills', 'tech stack', 'technology', 'technologies', 'language', 'languages', 'tools', 'know', 'tech'])) {
    return {
      text: skillGroups.map((g) => `**${g.title}**: ${list(g.items)}`).join('\n'),
      actions: [{ label: 'Open Skills', hash: 'skills' }],
    }
  }
  // freelance / hire
  if (hasAny(q, ['freelance', 'freelancing', 'zcoders', 'z coders', 'hire', 'hiring', 'service', 'services', 'client', 'price', 'pricing', 'cost', 'rate', 'quote', 'website for', 'build me', 'available', 'availability'])) {
    return {
      text: `${freelance.introThird}\n\nServices: ${list(freelance.services.map((s) => s.title))}.\n\nFor a quote, share your idea by email or WhatsApp and he will reply with a plan and timeline.`,
      actions: [{ label: 'Open Freelance', hash: 'freelance' }, { label: 'WhatsApp', href: links.whatsapp }],
    }
  }

  // experience / education
  if (hasAny(q, ['experience', 'intern', 'internship', 'job', 'company', 'sri ram', 'roofing', 'worked'])) {
    const e = experience[0]
    return { text: `${e.title} at ${e.place} (${e.period}). ${e.points[0]} ${e.points[1]}`, actions: [{ label: 'Open Experience', hash: 'experience' }] }
  }
  if (hasAny(q, ['education', 'college', 'university', 'degree', 'study', 'studying', 'bsc', 'student', 'graduate', 'graduation', 'madras'])) {
    const e = education[0]
    return { text: `${e.title} at ${e.place}, ${e.period}. Coursework includes web development, UI/UX design, artificial intelligence and database management.` }
  }
  if (hasAny(q, ['achievement', 'achievements', 'accomplish'])) {
    return { text: achievements.map((a) => `• ${a}`).join('\n') }
  }

  // contact
  if (hasAny(q, ['email', 'mail', 'contact', 'reach', 'phone', 'number', 'call', 'whatsapp', 'mobile', 'talk'])) {
    return {
      text: `Email: ${profile.email}\nPhone: ${profile.phone}\nYou can also message him on WhatsApp.`,
      actions: [
        { label: 'Email', href: links.email },
        { label: 'WhatsApp', href: links.whatsapp },
        { label: 'Contact section', hash: 'contact' },
      ],
    }
  }
  if (hasAny(q, ['linkedin', 'github', 'social', 'profile link'])) {
    return {
      text: `GitHub: ${links.github}\nLinkedIn: ${links.linkedin}`,
      actions: [{ label: 'GitHub', href: links.github }, { label: 'LinkedIn', href: links.linkedin }],
    }
  }
  if (hasAny(q, ['resume', 'cv', 'curriculum'])) {
    return { text: 'You can download his latest resume here.', actions: [{ label: 'Download resume', href: links.resume, download: true }] }
  }
  if (hasAny(q, ['where', 'location', 'live', 'city', 'based', 'from'])) {
    return { text: `He is based in ${profile.location}.` }
  }

  // about
  if (hasAny(q, ['who', 'about', 'yoga', 'yogaselvam', 'introduce', 'tell me about him', 'tell me about yourself', 'intro'])) {
    return {
      text: `${profile.fullName}: ${profile.bioThird}`,
      chips: ['What are your best projects?', 'What skills do you have?'],
    }
  }

  return null
}

export const fallbackAnswer = {
  text: 'I am not sure about that one. I can tell you about Yogaselvam\'s projects, skills, education, freelance work or contact details. For anything else, email him directly.',
  chips: ['What are your best projects?', 'What skills do you have?', 'How can I contact you?'],
  actions: [{ label: 'Email him', href: links.email }],
}
