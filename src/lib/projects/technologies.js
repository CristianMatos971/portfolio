export const TECHNOLOGIES = Object.freeze([
  // Languages
  { id: 'javascript', label: 'JavaScript', group: 'languages' },
  { id: 'typescript', label: 'TypeScript', group: 'languages' },
  { id: 'python', label: 'Python', group: 'languages' },
  { id: 'csharp', label: 'C#', group: 'languages' },
  { id: 'cpp', label: 'C++', group: 'languages' },
  { id: 'c', label: 'C', group: 'languages' },
  { id: 'java', label: 'Java', group: 'languages' },
  { id: 'kotlin', label: 'Kotlin', group: 'languages' },
  { id: 'swift', label: 'Swift', group: 'languages' },
  { id: 'go', label: 'Go', group: 'languages' },
  { id: 'rust', label: 'Rust', group: 'languages' },
  { id: 'php', label: 'PHP', group: 'languages' },
  { id: 'ruby', label: 'Ruby', group: 'languages' },
  { id: 'dart', label: 'Dart', group: 'languages' },
  { id: 'lua', label: 'Lua', group: 'languages' },
  { id: 'gdscript', label: 'GDScript', group: 'languages' },
  { id: 'sql', label: 'SQL', group: 'languages' },
  { id: 'html', label: 'HTML5', group: 'languages' },
  { id: 'css', label: 'CSS3', group: 'languages' },

  // Frontend
  { id: 'react', label: 'React', group: 'frontend' },
  { id: 'nextjs', label: 'Next.js', group: 'frontend' },
  { id: 'vite', label: 'Vite', group: 'frontend' },
  { id: 'vue', label: 'Vue.js', group: 'frontend' },
  { id: 'nuxt', label: 'Nuxt', group: 'frontend' },
  { id: 'svelte', label: 'Svelte', group: 'frontend' },
  { id: 'angular', label: 'Angular', group: 'frontend' },
  { id: 'astro', label: 'Astro', group: 'frontend' },
  { id: 'tailwindcss', label: 'Tailwind CSS', group: 'frontend' },
  { id: 'bootstrap', label: 'Bootstrap', group: 'frontend' },
  { id: 'jquery', label: 'jQuery', group: 'frontend' },
  { id: 'sass', label: 'Sass', group: 'frontend' },
  { id: 'react-router', label: 'React Router', group: 'frontend' },
  { id: 'motion', label: 'Motion', group: 'frontend' },
  { id: 'threejs', label: 'Three.js', group: 'frontend' },
  { id: 'webgl', label: 'WebGL', group: 'frontend' },

  // Backend
  { id: 'nodejs', label: 'Node.js', group: 'backend' },
  { id: 'express', label: 'Express', group: 'backend' },
  { id: 'fastify', label: 'Fastify', group: 'backend' },
  { id: 'nestjs', label: 'NestJS', group: 'backend' },
  { id: 'django', label: 'Django', group: 'backend' },
  { id: 'fastapi', label: 'FastAPI', group: 'backend' },
  { id: 'spring', label: 'Spring Boot', group: 'backend' },
  { id: 'dotnet', label: '.NET', group: 'backend' },
  { id: 'laravel', label: 'Laravel', group: 'backend' },
  { id: 'graphql', label: 'GraphQL', group: 'backend' },
  { id: 'rest-api', label: 'REST API', group: 'backend' },
  { id: 'prisma', label: 'Prisma', group: 'backend' },

  // Mobile
  { id: 'react-native', label: 'React Native', group: 'mobile' },
  { id: 'expo', label: 'Expo', group: 'mobile' },
  { id: 'flutter', label: 'Flutter', group: 'mobile' },
  { id: 'electron', label: 'Electron', group: 'mobile' },
  { id: 'tauri', label: 'Tauri', group: 'mobile' },

  // Game Dev
  { id: 'godot', label: 'Godot', group: 'game-dev' },
  { id: 'unity', label: 'Unity', group: 'game-dev' },
  { id: 'unreal', label: 'Unreal Engine', group: 'game-dev' },
  { id: 'phaser', label: 'Phaser', group: 'game-dev' },
  { id: 'pixijs', label: 'PixiJS', group: 'game-dev' },
  { id: 'sdl', label: 'SDL', group: 'game-dev' },
  { id: 'aseprite', label: 'Aseprite', group: 'game-dev' },

  // Databases
  { id: 'postgresql', label: 'PostgreSQL', group: 'databases' },
  { id: 'mysql', label: 'MySQL', group: 'databases' },
  { id: 'sqlite', label: 'SQLite', group: 'databases' },
  { id: 'mongodb', label: 'MongoDB', group: 'databases' },
  { id: 'redis', label: 'Redis', group: 'databases' },
  { id: 'supabase', label: 'Supabase', group: 'databases' },
  { id: 'firebase', label: 'Firebase', group: 'databases' },

  // DevOps & Tooling
  { id: 'git', label: 'Git', group: 'tooling' },
  { id: 'github-actions', label: 'GitHub Actions', group: 'tooling' },
  { id: 'docker', label: 'Docker', group: 'tooling' },
  { id: 'linux', label: 'Linux', group: 'tooling' },
  { id: 'nginx', label: 'Nginx', group: 'tooling' },
  { id: 'aws', label: 'AWS', group: 'tooling' },
  { id: 'cloudflare', label: 'Cloudflare', group: 'tooling' },
  { id: 'vercel', label: 'Vercel', group: 'tooling' },
  { id: 'vitest', label: 'Vitest', group: 'tooling' },
  { id: 'playwright', label: 'Playwright', group: 'tooling' },

  // Design & 3D
  { id: 'figma', label: 'Figma', group: 'design' },
  { id: 'blender', label: 'Blender', group: 'design' },
])

export const TECHNOLOGY_BY_ID = Object.freeze(
  Object.fromEntries(TECHNOLOGIES.map((item) => [item.id, item])),
)

export function isValidTechnologyId(id) {
  return typeof id === 'string' && Object.hasOwn(TECHNOLOGY_BY_ID, id.trim())
}

export function getTechnologyLabel(id) {
  return TECHNOLOGY_BY_ID[id]?.label ?? id
}
