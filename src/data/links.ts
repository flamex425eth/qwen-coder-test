export interface Link {
  id: string;
  title: string;
  url: string;
  description: string;
  categoryId: string;
  tags: string[];
  addedAt: string;
}

export const links: Link[] = [
  {
    id: '1',
    title: 'React Documentation',
    url: 'https://react.dev',
    description: 'Официальная документация React с примерами и туториалами',
    categoryId: 'dev-docs',
    tags: ['React', 'документация', 'фронтенд'],
    addedAt: '2024-01-10',
  },
  {
    id: '2',
    title: 'TypeScript Handbook',
    url: 'https://www.typescriptlang.org/docs',
    description: 'Полное руководство по TypeScript от Microsoft',
    categoryId: 'dev-docs',
    tags: ['TypeScript', 'документация', 'типы'],
    addedAt: '2024-01-12',
  },
  {
    id: '3',
    title: 'VS Code',
    url: 'https://code.visualstudio.com',
    description: 'Популярный редактор кода от Microsoft',
    categoryId: 'dev-tools',
    tags: ['IDE', 'редактор', 'инструменты'],
    addedAt: '2024-01-08',
  },
  {
    id: '4',
    title: 'Figma',
    url: 'https://www.figma.com',
    description: 'Онлайн-инструмент для дизайна интерфейсов',
    categoryId: 'dev-tools',
    tags: ['дизайн', 'UI', 'прототипирование'],
    addedAt: '2024-01-15',
  },
  {
    id: '5',
    title: 'CSS Grid Tutorial',
    url: 'https://css-tricks.com/snippets/css/complete-guide-grid/',
    description: 'Полное руководство по CSS Grid Layout',
    categoryId: 'dev-tutorials',
    tags: ['CSS', 'Grid', 'вёрстка', 'туториал'],
    addedAt: '2024-02-01',
  },
  {
    id: '6',
    title: 'Dribbble',
    url: 'https://dribbble.com',
    description: 'Платформа для вдохновения дизайнерскими работами',
    categoryId: 'design-inspiration',
    tags: ['дизайн', 'вдохновение', 'UI'],
    addedAt: '2024-01-20',
  },
  {
    id: '7',
    title: 'Unsplash',
    url: 'https://unsplash.com',
    description: 'Бесплатные фотографии высокого качества',
    categoryId: 'design-resources',
    tags: ['фото', 'ресурсы', 'бесплатно'],
    addedAt: '2024-01-18',
  },
  {
    id: '8',
    title: 'Coolors',
    url: 'https://coolors.co',
    description: 'Генератор цветовых палитр',
    categoryId: 'design-colors',
    tags: ['цвета', 'палитра', 'генератор'],
    addedAt: '2024-02-05',
  },
  {
    id: '9',
    title: 'Coursera',
    url: 'https://www.coursera.org',
    description: 'Онлайн-курсы от университетов и компаний',
    categoryId: 'learn-courses',
    tags: ['курсы', 'обучение', 'университеты'],
    addedAt: '2024-01-25',
  },
  {
    id: '10',
    title: 'Fireship YouTube',
    url: 'https://www.youtube.com/@Fireship',
    description: 'Канал о веб-разработке и технологиях в кратком формате',
    categoryId: 'learn-youtube',
    tags: ['YouTube', 'разработка', 'видео'],
    addedAt: '2024-02-10',
  },
];
