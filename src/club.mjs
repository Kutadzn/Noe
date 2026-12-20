// Tarifs en euros et destinations publiques du Club. Aucun identifiant privé.
export const club = {
  origin: 'https://ascension-club.pages.dev',
  email: 'nono.rb44@gmail.com',
  offers: {
    month: { price: 20, url: 'app.html?plan=month' },
    year:  { price: 160, url: 'app.html?plan=year' }
  }
}

export const programs = [
  ['debardeur', 'Débuter', 'Start calisthenics', 8],
  ['traction', '10 tractions', '10 pull-ups', 6],
  ['front', 'Front lever', 'Front lever', 8],
  ['muscleup', 'Muscle-up', 'Muscle-up', 8],
  ['hspu', 'Handstand push-up', 'Handstand push-up', 12],
  ['unbras', 'One arm handstand', 'One arm handstand', 10]
]

export const courses = [
  ['Le handstand et le HSPU', 'Handstand and HSPU', 21],
  ['Le one arm handstand', 'One arm handstand', 12],
  ['La planche', 'The planche', 17],
  ['Le front lever', 'Front lever', 15],
  ['Le muscle-up', 'Muscle-up', 12],
  ['Tes 10 premières tractions', 'Your first 10 pull-ups', 9],
  ['Débuter la callisthénie', 'Start calisthenics', 9],
  ['Le Protocole S.A.R.', 'The S.E.R. Protocol', 18],
  ['La Méthode Ascension', 'The Ascension Method', 10]
]

export const lessons = courses.reduce((total, course) => total + course[2], 0)

export function rates(en) {
  const { month, year } = club.offers
  const euro = amount => new Intl.NumberFormat(en ? 'en-IE' : 'fr-FR', {
    style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2
  }).format(amount)
  return {
    month: euro(month.price), year: euro(year.price),
    equivalent: euro(year.price / 12),
    saving: 12 - year.price / month.price
  }
}
