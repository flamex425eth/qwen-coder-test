export interface Category {
  id: string;
  name: string;
  children?: Category[];
  type: 'notes' | 'files' | 'links' | 'books';
}

export const notesCategories: Category[] = [
  {
    id: 'work',
    name: 'Работа',
    type: 'notes',
    children: [
      { id: 'work-projects', name: 'Проекты', type: 'notes' },
      { id: 'work-meetings', name: 'Встречи', type: 'notes' },
      { id: 'work-ideas', name: 'Идеи', type: 'notes' },
    ],
  },
  {
    id: 'personal',
    name: 'Личное',
    type: 'notes',
    children: [
      { id: 'personal-diary', name: 'Дневник', type: 'notes' },
      { id: 'personal-goals', name: 'Цели', type: 'notes' },
      { id: 'personal-health', name: 'Здоровье', type: 'notes' },
    ],
  },
  {
    id: 'equipment',
    name: 'Оборудование',
    type: 'notes',
    children: [
      { id: 'equipment-motherboard', name: 'Материнская плата', type: 'notes' },
      { id: 'equipment-cpu', name: 'Процессор', type: 'notes' },
      { id: 'equipment-ram', name: 'Оперативная память', type: 'notes' },
      { id: 'equipment-gpu', name: 'Видеокарта', type: 'notes' },
      { id: 'equipment-storage', name: 'Накопители', type: 'notes' },
      { id: 'equipment-psu', name: 'Блок питания', type: 'notes' },
      { id: 'equipment-cooling', name: 'Охлаждение', type: 'notes' },
    ],
  },
  {
    id: 'study',
    name: 'Учёба',
    type: 'notes',
    children: [
      { id: 'study-courses', name: 'Курсы', type: 'notes' },
      { id: 'study-books', name: 'Конспекты', type: 'notes' },
      { id: 'study-languages', name: 'Языки', type: 'notes' },
    ],
  },
];

export const filesCategories: Category[] = [
  {
    id: 'documents',
    name: 'Документы',
    type: 'files',
    children: [
      { id: 'docs-contracts', name: 'Договоры', type: 'files' },
      { id: 'docs-invoices', name: 'Счета', type: 'files' },
      { id: 'docs-reports', name: 'Отчёты', type: 'files' },
    ],
  },
  {
    id: 'images',
    name: 'Изображения',
    type: 'files',
    children: [
      { id: 'img-photos', name: 'Фото', type: 'files' },
      { id: 'img-screenshots', name: 'Скриншоты', type: 'files' },
      { id: 'img-designs', name: 'Дизайн', type: 'files' },
    ],
  },
  {
    id: 'archives',
    name: 'Архивы',
    type: 'files',
    children: [
      { id: 'arch-2023', name: '2023', type: 'files' },
      { id: 'arch-2024', name: '2024', type: 'files' },
    ],
  },
];

export const linksCategories: Category[] = [
  {
    id: 'dev',
    name: 'Разработка',
    type: 'links',
    children: [
      { id: 'dev-docs', name: 'Документация', type: 'links' },
      { id: 'dev-tools', name: 'Инструменты', type: 'links' },
      { id: 'dev-tutorials', name: 'Туториалы', type: 'links' },
    ],
  },
  {
    id: 'design',
    name: 'Дизайн',
    type: 'links',
    children: [
      { id: 'design-inspiration', name: 'Вдохновение', type: 'links' },
      { id: 'design-resources', name: 'Ресурсы', type: 'links' },
      { id: 'design-colors', name: 'Цвета', type: 'links' },
    ],
  },
  {
    id: 'learning',
    name: 'Обучение',
    type: 'links',
    children: [
      { id: 'learn-courses', name: 'Курсы', type: 'links' },
      { id: 'learn-youtube', name: 'YouTube', type: 'links' },
    ],
  },
];

export const booksCategories: Category[] = [
  {
    id: 'fiction',
    name: 'Художественная',
    type: 'books',
    children: [
      { id: 'fiction-scifi', name: 'Научная фантастика', type: 'books' },
      { id: 'fiction-fantasy', name: 'Фэнтези', type: 'books' },
      { id: 'fiction-classics', name: 'Классика', type: 'books' },
    ],
  },
  {
    id: 'nonfiction',
    name: 'Нон-фикшн',
    type: 'books',
    children: [
      { id: 'nonfiction-tech', name: 'Технологии', type: 'books' },
      { id: 'nonfiction-business', name: 'Бизнес', type: 'books' },
      { id: 'nonfiction-psychology', name: 'Психология', type: 'books' },
    ],
  },
  {
    id: 'education',
    name: 'Учебная',
    type: 'books',
    children: [
      { id: 'edu-math', name: 'Математика', type: 'books' },
      { id: 'edu-programming', name: 'Программирование', type: 'books' },
    ],
  },
];
