import { LocalizedText } from './LocalizedText.js'

export class Project {
  constructor({ id, title, highlights, url, links = [], note }) {
    this.id = id
    this.title = new LocalizedText(title)
    this.highlights = highlights.map((h) => new LocalizedText(h))
    this.url = url
    this.note = note ? new LocalizedText(note) : null
    this.links = links.map((l) => ({ label: new LocalizedText(l.label), url: l.url }))
  }

  getTitle(lang) {
    return this.title.get(lang)
  }

  getNote(lang) {
    return this.note ? this.note.get(lang) : ''
  }

  getLinks(lang) {
    return this.links.map((l) => ({ label: l.label.get(lang), url: l.url }))
  }

  getHighlights(lang) {
    return this.highlights.map((h) => h.get(lang))
  }
}
