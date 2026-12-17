export interface Book {
  id: string;
  title: string;
  author: string;
  categoryId: string;
  tags: string[];
  status: 'reading' | 'completed' | 'planned';
  rating?: number;
  addedAt: string;
}

export const books: Book[] = [
  {
    id: '1',
    title: 'Дюна',
    author: 'Фрэнк Герберт',
    categoryId: 'fiction-scifi',
    tags: ['фантастика', 'классика', 'космос'],
    status: 'completed',
    rating: 5,
    addedAt: '2024-01-05',
  },
  {
    id: '2',
    title: 'Нейромант',
    author: 'Уильям Гибсон',
    categoryId: 'fiction-scifi',
    tags: ['киберпанк', 'фантастика', 'хакеры'],
    status: 'reading',
    addedAt: '2024-01-20',
  },
  {
    id: '3',
    title: 'Властелин колец',
    author: 'Дж.Р.Р. Толкин',
    categoryId: 'fiction-fantasy',
    tags: ['фэнтези', 'классика', 'эпос'],
    status: 'completed',
    rating: 5,
    addedAt: '2023-12-01',
  },
  {
    id: '4',
    title: 'Имя розы',
    author: 'Умберто Эко',
    categoryId: 'fiction-classics',
    tags: ['детектив', 'средневековье', 'классика'],
    status: 'planned',
    addedAt: '2024-02-01',
  },
  {
    id: '5',
    title: 'Чистый код',
    author: 'Роберт Мартин',
    categoryId: 'nonfiction-tech',
    tags: ['программирование', 'код', 'best practices'],
    status: 'completed',
    rating: 4,
    addedAt: '2024-01-10',
  },
  {
    id: '6',
    title: 'Дизайн-мышление в бизнесе',
    author: 'Тим Браун',
    categoryId: 'nonfiction-business',
    tags: ['бизнес', 'дизайн', 'инновации'],
    status: 'reading',
    addedAt: '2024-01-25',
  },
  {
    id: '7',
    title: 'Думай медленно, решай быстро',
    author: 'Даниэль Канеман',
    categoryId: 'nonfiction-psychology',
    tags: ['психология', 'мышление', 'когнитивистика'],
    status: 'completed',
    rating: 5,
    addedAt: '2023-11-15',
  },
  {
    id: '8',
    title: 'Линейная алгебра',
    author: 'Гилберт Стренг',
    categoryId: 'edu-math',
    tags: ['математика', 'алгебра', 'учебник'],
    status: 'reading',
    addedAt: '2024-02-05',
  },
  {
    id: '9',
    title: 'Грокаем алгоритмы',
    author: 'Адитья Бхаргава',
    categoryId: 'edu-programming',
    tags: ['алгоритмы', 'программирование', 'учебник'],
    status: 'completed',
    rating: 4,
    addedAt: '2024-01-15',
  },
  {
    id: '10',
    title: 'Structure and Interpretation of Computer Programs',
    author: 'Sussman, Abelson',
    categoryId: 'edu-programming',
    tags: ['SICP', 'Lisp', 'программирование', 'классика'],
    status: 'planned',
    addedAt: '2024-02-10',
  },
];
