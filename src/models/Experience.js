import { LocalizedText } from './LocalizedText.js'

export class Experience {
  constructor({ role, company, duration, highlights }) {
    this.role = new LocalizedText(role)
    this.company = company
    this.duration = new LocalizedText(duration)
    this.highlights = highlights.map((h) => new LocalizedText(h))
  }

  getRole(lang) {
    return this.role.get(lang)
  }

  getDuration(lang) {
    return this.duration.get(lang)
  }

  getHighlights(lang) {
    return this.highlights.map((h) => h.get(lang))
  }
}
