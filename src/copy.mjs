import { lessons, courses, programs } from './club.mjs'

export function copy(en) {
  const t = (fr, eng) => en ? eng : fr
  return {
    title: t('Ascension Club • Callisthénie avec Noé', 'Ascension Club • Calisthenics with Noé'),
    description: t('Programmes guidés au poids du corps, à la maison ou au parc.', 'Guided bodyweight training, at home or at the park.'),
    headline: t(['Passe', 'au niveau', 'supérieur.'], ['Take it', 'to the next', 'level.']),
    logIn: t('Voir l’appli', 'View app'),
    start: t('Commencer', 'Get started'),
    flexibility: t('Sans engagement', 'Cancel anytime'),
    join: t('Essayer l’appli', 'Try the app'),
    month: t('mois', 'month'),
    year: t('an', 'year'),
    stats: [[programs.length, t('programmes', 'programs')], [lessons, t('leçons', 'lessons')], [12, t('diagnostics', 'diagnostics')]],
    steps: t([
      ['Test de niveau', 'On voit où tu en es.'],
      ['Ton programme', 'Adapté à ton niveau et à tes jours.'],
      ['Tu progresses', 'Séance guidée, chrono, suivi.']
    ], [
      ['Level test', 'Find out where to start.'],
      ['Your program', 'Matched to your level and training days.'],
      ['Track your progress', 'Guided sessions, rest timer and personal records.']
    ]),
    levels: t('Quel niveau faut-il avoir ?', 'What level do I need?'),
    levelAnswer: t('Tu peux suivre Débuter même si tu ne fais pas encore une traction. Le test de niveau te conseille un programme en 2 minutes.', 'You can start with Start calisthenics even if you can’t do a pull-up yet. The 2-minute level test helps you pick a program.'),
    missingLevels: t('Prérequis des autres programmes', 'Requirements for the other programs'),
    training: t(`${courses.length} formations et ${lessons} leçons`, `${courses.length} courses and ${lessons} lessons`),
    more: t('Quoi d’autre dans le Club ?', 'What else is in the Club?'),
    extras: t([
      ['Ton programme sur mesure', 'Réponds à un questionnaire de 3 minutes pour adapter tes séances à tes objectifs.'],
      ['9 arbres de progression', 'Pour les tractions, les pompes, les dips, le handstand, le HSPU, le front lever, la planche, le muscle-up et le L-sit.'],
      ['5 masterclasses en français', 'Front lever, 10 tractions, muscle-up, handstand et entraînement quand tu manques de temps.'],
      ['« Je bloque »', '12 diagnostics pour comprendre ce qui te freine et savoir quoi changer à ta prochaine séance.'],
      ['Exercices et outils', '41 exercices avec leurs variantes, séances express, mobilité guidée, chronos, EMOM, compteur Micro-Hold, calculateur nutritionnel et recettes.'],
      ['Suivi et communauté', 'Garde tes records, ton journal et tes photos privées. Pose tes questions et participe au défi du mois avec les membres.']
    ], [
      ['A tailored program', 'Answer a 3-minute questionnaire to adapt your sessions to your goals.'],
      ['9 skill trees', 'Track pull-ups, push-ups, dips, handstands, HSPU, front lever, planche, muscle-up and L-sit.'],
      ['5 masterclasses in French', 'Front lever, 10 pull-ups, muscle-up, handstand and training when you’re short on time.'],
      ['“I’m stuck”', '12 diagnostics to help you spot what’s holding you back and decide what to change next session.'],
      ['Exercises and tools', '41 exercises and variations, express workouts, guided mobility, timers, EMOM, a Micro-Hold counter, a nutrition calculator and recipes.'],
      ['Tracking and community', 'Save your records, journal and private photos. Ask questions and join the monthly challenge.']
    ]),
    story: t('Moi, c’est Noé. En 2024, je pesais 45 kg. Aujourd’hui, j’en fais 75. Je pratique la callisthénie depuis 3 ans. Dans le Club, je te montre par où commencer et comment passer d’une figure à la suivante.', 'I’m Noé. In 2024 I weighed 45 kg. Today I weigh 75 kg. I’ve been training calisthenics for 3 years. In the Club, I show you where to start and how to move from one skill to the next.'),
    missing: t('À COMPLÉTER', 'TO BE COMPLETED'),
    faq: t([
      ['Je débute, c’est pour moi ?', 'Oui. Avec Débuter, tu peux commencer par des tractions australiennes et des négatives avant de réussir ta première traction.'],
      ['De quel matériel j’ai besoin ?', 'Une barre de traction et des barres parallèles pour les dips. Tu peux aussi t’entraîner au parc. Pour le handstand, un mur suffit.'],
      ['Combien de temps dure une séance ?', 'Compte environ 45 minutes, 3 fois par semaine. Les jours où tu as moins de temps, tu peux choisir une séance express de 15 à 45 minutes.'],
      ['Comment je résilie ?', 'Dans ton profil, choisis « Gérer ou résilier ». Tu gardes ton accès jusqu’à la fin de la période déjà payée.'],
      ['Le coaching individuel est inclus ?', 'Le coaching est vendu séparément. Il comprend des corrections chaque semaine et des appels. Tu peux réserver un appel depuis l’appli.']
    ], [
      ['Can I start as a complete beginner?', 'Yes. Start calisthenics includes Australian pull-ups and negatives to help you work towards your first pull-up.'],
      ['What equipment do I need?', 'A pull-up bar and parallel bars for dips. You can also train at a park. A wall is enough for handstands.'],
      ['How long is a session?', 'About 45 minutes, 3 times a week. On busy days, you can pick an express session lasting 15 to 45 minutes.'],
      ['How do I cancel?', 'In your profile, choose “Manage or cancel”. You keep access until the end of the period you’ve paid for.'],
      ['Is one-to-one coaching included?', 'Coaching is sold separately. It includes weekly form checks and calls in French. You can book a call in the app.']
    ]),
    terms: t('CGV', 'Terms of sale'),
    notice: t('Mentions légales', 'Legal notice')
  }
}
