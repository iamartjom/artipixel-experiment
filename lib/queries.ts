export const getAllProjects = `*[_type == "project"] | order(order asc) {
  _id,
  title,
  titleDe,
  "slug": slug.current,
  category,
  categoryDe,
  type,
  typeDe,
  coverImage,
  liveUrl,
  description,
  descriptionDe,
  tags
}`;

export const getProjectBySlug = `*[_type == "project" && slug.current == $slug][0] {
  _id,
  title,
  titleDe,
  "slug": slug.current,
  category,
  categoryDe,
  type,
  typeDe,
  coverImage,
  liveUrl,
  description,
  descriptionDe,
  tags
}`;

export const latestProjectsQuery = `*[_type == "project"] | order(order asc)[0...4] {
  _id,
  title,
  titleDe,
  "slug": slug.current,
  category,
  categoryDe,
  type,
  typeDe,
  coverImage,
  liveUrl
}`;

export const getServicesQuery = `*[_type == "service"] | order(order asc) {
  _id,
  title,
  titleDe,
  description,
  descriptionDe,
  includes,
  includesDe,
  time,
  timeDe,
  order
}`;

export const getFAQsQuery = `*[_type == "faq"] | order(order asc) {
  _id,
  question,
  questionDe,
  answer,
  answerDe
}`;

export const getProcessStepsQuery = `*[_type == "processStep"] | order(order asc) {
  _id,
  number,
  title,
  titleDe,
  description,
  descriptionDe
}`;

export const getUSPsQuery = `*[_type == "usp"] | order(order asc) {
  _id,
  title,
  titleDe,
  description,
  descriptionDe
}`;

export const getSiteSettingsQuery = `*[_type == "siteSettings"][0] {
  aboutTitle,
  aboutTitleDe,
  aboutBio,
  aboutBioDe,
  profileImage,
  skills,
  skillsDe,
  location,
  locationDe,
  ctaTitle,
  ctaTitleDe,
  ctaSubtitle,
  ctaSubtitleDe
}`;

export const getHeroSectionQuery = `*[_type == "heroSection"][0] {
  heroProjects[]-> {
    _id,
    title,
    titleDe,
    "slug": slug.current,
    coverImage
  }
}`;
