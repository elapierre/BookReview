const books = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    description: 'A novel about choices, regrets, and the many lives we could have lived.',
    image: 'https://via.placeholder.com/120x170?text=Cover',
    reviews: [
      { reviewer: 'Alice', rating: 5, text: 'Beautifully written, made me think deeply.', date: '2024-07-12' },
      { reviewer: 'Ben', rating: 4, text: 'Very engaging, a few slow parts but worth it.', date: '2024-08-01' }
    ]
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    description: 'Tiny changes, remarkable results — practical strategies for forming good habits.',
    image: 'https://via.placeholder.com/120x170?text=Cover',
    reviews: [
      { reviewer: 'Claire', rating: 5, text: 'Actionable and concise. I built better routines.', date: '2023-11-22' }
    ]
  },
  {
    id: '3',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    description: 'A lone astronaut must save humanity in this high-stakes, science-forward adventure.',
    image: 'https://via.placeholder.com/120x170?text=Cover',
    reviews: []
  }
]

export default books
