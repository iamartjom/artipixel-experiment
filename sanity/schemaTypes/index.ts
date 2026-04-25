import { type SchemaTypeDefinition } from 'sanity'
import project from './project'
import service from './service'
import siteSettings from './siteSettings'
import faq from './faq'
import processStep from './processStep'
import usp from './usp'
import heroSection from './heroSection'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [project, service, siteSettings, faq, processStep, usp, heroSection],
}
