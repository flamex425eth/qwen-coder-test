export interface FileItem {
  id: string;
  name: string;
  type: string;
  size: string;
  categoryId: string;
  tags: string[];
  uploadedAt: string;
}

export const files: FileItem[] = [
  {
    id: '1',
    name: 'Договор_аренды_2024.pdf',
    type: 'PDF',
    size: '2.4 МБ',
    categoryId: 'docs-contracts',
    tags: ['договор', 'аренда', '2024'],
    uploadedAt: '2024-01-10',
  },
  {
    id: '2',
    name: 'Счёт_интернет_январь.pdf',
    type: 'PDF',
    size: '156 КБ',
    categoryId: 'docs-invoices',
    tags: ['счёт', 'интернет', 'январь'],
    uploadedAt: '2024-01-15',
  },
  {
    id: '3',
    name: 'Квартальный_отчёт_Q4.xlsx',
    type: 'XLSX',
    size: '1.8 МБ',
    categoryId: 'docs-reports',
    tags: ['отчёт', 'Q4', 'квартальный'],
    uploadedAt: '2024-01-05',
  },
  {
    id: '4',
    name: 'Фото_команды_корпоратив.jpg',
    type: 'JPG',
    size: '4.2 МБ',
    categoryId: 'img-photos',
    tags: ['фото', 'команда', 'корпоратив'],
    uploadedAt: '2024-01-20',
  },
  {
    id: '5',
    name: 'Скриншот_баг_репорт.png',
    type: 'PNG',
    size: '890 КБ',
    categoryId: 'img-screenshots',
    tags: ['скриншот', 'баг', 'репорт'],
    uploadedAt: '2024-01-18',
  },
  {
    id: '6',
    name: 'Макет_лендинга_v3.fig',
    type: 'FIG',
    size: '12.5 МБ',
    categoryId: 'img-designs',
    tags: ['дизайн', 'лендинг', 'макет'],
    uploadedAt: '2024-02-01',
  },
  {
    id: '7',
    name: 'Бэкап_проекта_декабрь.zip',
    type: 'ZIP',
    size: '245 МБ',
    categoryId: 'arch-2023',
    tags: ['бэкап', 'проект', 'декабрь'],
    uploadedAt: '2024-01-02',
  },
  {
    id: '8',
    name: 'Архив_документов_2024.zip',
    type: 'ZIP',
    size: '89 МБ',
    categoryId: 'arch-2024',
    tags: ['архив', 'документы', '2024'],
    uploadedAt: '2024-02-10',
  },
];
