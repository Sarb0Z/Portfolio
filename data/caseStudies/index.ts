import type { CaseStudy } from './types'
import invisily from './invisily'
import mailstation from './mailstation'
import taxdrop from './taxdrop'
import incura from './incura'
import meridian from './meridian'
import colloidSwarm from './colloidSwarm'
import instudi from './instudi'
import bitely from './bitely'
import remotejob from './remotejob'
import raviTravels from './raviTravels'
import pentestbot from './pentestbot'

export type { CaseStudy }

/* Strongest first: the home page, the Work page and the previous and next links use this order. */
const caseStudies: CaseStudy[] = [
  invisily,
  mailstation,
  taxdrop,
  incura,
  meridian,
  colloidSwarm,
  instudi,
  bitely,
  remotejob,
  raviTravels,
  pentestbot,
]

export default caseStudies
