// Invented data for the fixture. Prices in pounds per year.
export type Plot = {
  id: string
  size: "Full" | "Half" | "Quarter"
  holder: string | null
  since: string | null
  rent: number
  status: "Let" | "Vacant" | "Notice given" | "Overgrown"
}

export const plots: Plot[] = [
  { id: "A1", size: "Full", holder: "Odette Fairbairn", since: "2014", rent: 62, status: "Let" },
  { id: "A2", size: "Half", holder: "Rhys Mallory", since: "2021", rent: 34, status: "Let" },
  { id: "A3", size: "Half", holder: null, since: null, rent: 34, status: "Vacant" },
  { id: "A4", size: "Full", holder: "Hamid Sadeghi", since: "2019", rent: 62, status: "Overgrown" },
  { id: "B1", size: "Quarter", holder: "Wen Liu", since: "2023", rent: 19, status: "Let" },
  { id: "B2", size: "Full", holder: "Gwen Ashdown", since: "2008", rent: 62, status: "Notice given" },
  { id: "B3", size: "Half", holder: "Piotr Zielinski", since: "2022", rent: 34, status: "Let" },
  { id: "B4", size: "Quarter", holder: null, since: null, rent: 19, status: "Vacant" },
]

export type Applicant = { position: number; name: string; applied: string; wants: Plot["size"]; postcode: string }

export const waitingList: Applicant[] = [
  { position: 1, name: "Martha Quigley", applied: "3 Feb 2025", wants: "Half", postcode: "GL4 2QT" },
  { position: 2, name: "Sunil Varma", applied: "19 Mar 2025", wants: "Full", postcode: "GL4 3HB" },
  { position: 3, name: "Agnieszka Nowak", applied: "2 Jun 2025", wants: "Quarter", postcode: "GL1 5RS" },
  { position: 4, name: "Tom Brannigan", applied: "27 Aug 2025", wants: "Half", postcode: "GL4 2PL" },
  { position: 5, name: "Ifeoma Eze", applied: "11 Jan 2026", wants: "Half", postcode: "GL3 1DD" },
]
