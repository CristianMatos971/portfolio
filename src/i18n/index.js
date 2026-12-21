import adminEn from './en/admin'
import commonEn from './en/common'
import homeEn from './en/home'
import projectsEn from './en/projects'
import adminPt from './pt/admin'
import commonPt from './pt/common'
import homePt from './pt/home'
import projectsPt from './pt/projects'

export const translations = {
  pt: {
    common: commonPt,
    home: homePt,
    projects: projectsPt,
    ...(import.meta.env.DEV ? { admin: adminPt } : {}),
  },
  en: {
    common: commonEn,
    home: homeEn,
    projects: projectsEn,
    ...(import.meta.env.DEV ? { admin: adminEn } : {}),
  },
}
