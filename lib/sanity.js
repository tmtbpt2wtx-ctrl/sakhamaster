import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: 'tfn0y3eq',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
})

const builder = imageUrlBuilder(client)

export function urlFor(source) {
  return builder.image(source)
}

// Запросы для статей
export async function getArticles() {
  return client.fetch(`
    *[_type == "article"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      category,
      readTime,
      excerpt,
      publishedAt
    }
  `)
}

export async function getArticle(slug) {
  return client.fetch(`
    *[_type == "article" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      category,
      readTime,
      excerpt,
      content,
      publishedAt
    }
  `, { slug })
}

// Запросы для курсов
export async function getCourses() {
  return client.fetch(`
    *[_type == "course"] | order(order asc) {
      _id,
      title,
      slug,
      description,
      order,
      "lessonCount": count(lessons)
    }
  `)
}

export async function getCourse(slug) {
  return client.fetch(`
    *[_type == "course" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      description,
      order,
      lessons[]-> {
        _id,
        title,
        slug,
        order,
        description,
        duration,
        videoUrl
      }
    }
  `, { slug })
}
