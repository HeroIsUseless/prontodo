import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PronTodo',
    short_name: 'PronTodo',
    description: 'Get rewarded for your tasks with PronTodo.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#ff9000',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}
