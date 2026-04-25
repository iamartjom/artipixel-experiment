export const getAllProjects = `*[_type == "project"] | order(order asc) {
  _id,
  title,
  "slug": slug.current,
  category,
  type,
  coverImage,
  liveUrl,
  description,
  tags
}`;

export const getProjectBySlug = `*[_type == "project" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  category,
  type,
  coverImage,
  liveUrl,
  description,
  tags
}`;

export const latestProjectsQuery = `*[_type == "project"] | order(order asc)[0...4] {
  _id,
  title,
  "slug": slug.current,
  category,
  type,
  coverImage,
  liveUrl
}`;

export const getServicesQuery = `*[_type == "service"] | order(order asc) {
  _id,
  title,
  description,
  includes,
  time,
  order
}`;

export const getFAQsQuery = `*[_type == "faq"] | order(order asc) {
  _id,
  question,
  answer
}`;

export const getProcessStepsQuery = `*[_type == "processStep"] | order(order asc) {
  _id,
  number,
  title,
  description
}`;

export const getUSPsQuery = `*[_type == "usp"] | order(order asc) {
  _id,
  title,
  description
}`;

export const getSiteSettingsQuery = `*[_type == "siteSettings"][0] {
  aboutTitle,
  aboutBio,
  profileImage,
  skills,
  location,
  ctaTitle,
  ctaSubtitle
}`;

export const getHeroSectionQuery = `*[_type == "heroSection"][0] {
  heroProjects[]-> {
    _id,
    title,
    "slug": slug.current,
    coverImage
  }
}`;
