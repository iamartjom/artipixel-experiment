export default {
  name: 'project',
  title: 'Проект',
  type: 'document',
  fields: [
    { name: 'title', title: 'Название', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { 
      name: 'category', 
      title: 'Категория', 
      type: 'string', 
      options: { 
        list: ['Здоровье и медицина', 'Ремесло и строительство', 'Недвижимость', 'Красота и эстетика', 'Мероприятия', 'Прочее'] 
      } 
    },
    { 
      name: 'type', 
      title: 'Тип', 
      type: 'string', 
      options: { 
        list: ['Реальный проект', 'Концепт'] 
      } 
    },
    { name: 'coverImage', title: 'Обложка', type: 'image', options: { hotspot: true } },
    { name: 'liveUrl', title: 'Ссылка на сайт', type: 'url' },
    { name: 'description', title: 'Описание', type: 'text' },
    { name: 'tags', title: 'Теги', type: 'array', of: [{ type: 'string' }] },
    { name: 'order', title: 'Порядок', type: 'number' },
  ]
}
