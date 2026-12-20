import { club, rates } from './club.mjs'

export function legal(en, notice, missing) {
  const values = rates(en)
  const contact = `<a href="mailto:${club.email}">${club.email}</a>`
  if (notice) return en ? [
    ['Publisher and seller', `Noé Robin, sole trader (micro-entreprise), 6 rue de Bel Air, 44130 Bouvron, France. Contact Noé at ${contact}.`],
    ['SIRET', missing],
    ['Hosting', 'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, United States.'],
    ['Payments', 'Stripe Payments Europe, Ltd., Dublin, Ireland.'],
    ['Consumer mediator', missing]
  ] : [
    ['Éditeur et vendeur', `Noé Robin, entrepreneur individuel (micro-entreprise), 6 rue de Bel Air, 44130 Bouvron, France. Tu peux écrire à Noé à l’adresse ${contact}.`],
    ['SIRET', missing],
    ['Hébergement', 'Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis.'],
    ['Paiements', 'Stripe Payments Europe, Ltd., Dublin, Irlande.'],
    ['Médiateur de la consommation', missing]
  ]
  return en ? [
    ['Your subscription', 'Ascension Club gives you personal access to guided calisthenics programs, courses, tools and the community. One-to-one coaching is sold separately.'],
    ['Prices and payment', `The subscription costs ${values.month} per month or ${values.year} per year, including all taxes. VAT is not applicable under article 293 B of the French General Tax Code. Stripe charges your card at the start of each period until you cancel. We will email you at least 30 days before a price change. It will only affect future periods.`],
    ['Access', 'Once your payment is confirmed, use the code sent to the email address you paid with. Your account is personal. Do not share it.'],
    ['Cancellation', `You can cancel anytime from your profile under “Manage or cancel” or by emailing ${contact}. Access ends at the end of the paid period. You won’t be charged again.`],
    ['Right of withdrawal', 'For immediate access, you are asked at checkout to expressly consent to the start of digital content delivery and acknowledge that you lose your 14-day right of withdrawal when delivery starts, subject to the conditions of article L221-28 of the French Consumer Code.'],
    ['Community', 'Respect other members. Do not post insults, ads, offensive material or other people’s personal information. Abusive messages may be removed and access may be suspended after a warning, except in serious cases. You may delete your own posts at any time.'],
    ['Health', 'These programs do not replace medical advice. If you have an injury or health condition, consult a doctor before you begin. Stop if you feel sharp pain.'],
    ['Personal data', `The Club uses your email, first name, progress, messages and subscription information from Stripe to operate the service. Member data is stored with Supabase in the European Union and is not sold. To request access, correction or deletion, email ${contact}.`],
    ['Disputes', `French law applies. First contact ${contact}. If the dispute remains unresolved, you can contact a consumer mediator free of charge.<br>Consumer mediator · ${missing}`]
  ] : [
    ['Ton abonnement', 'Ascension Club te donne un accès personnel aux programmes de callisthénie, aux séances guidées, aux formations, aux outils et à la communauté. Le coaching individuel est vendu séparément.'],
    ['Prix et paiement', `L’abonnement coûte ${values.month} par mois ou ${values.year} par an, toutes taxes comprises. TVA non applicable, article 293 B du CGI. Stripe prélève ta carte au début de chaque période jusqu’à la résiliation. En cas de changement de prix, tu reçois un e-mail au moins 30 jours à l’avance. Le nouveau prix ne concerne que les périodes à venir.`],
    ['Accès', 'Après validation du paiement, connecte-toi avec le code envoyé à l’adresse e-mail utilisée pour payer. Ton accès est personnel. Ne le partage pas.'],
    ['Résiliation', `Tu peux résilier à tout moment depuis ton profil, dans « Gérer ou résilier », ou en écrivant à ${contact}. Tu gardes ton accès jusqu’à la fin de la période payée. Aucun nouveau prélèvement n’a lieu ensuite.`],
    ['Droit de rétractation', 'Pour accéder immédiatement au contenu numérique, il t’est demandé au moment du paiement de consentir expressément au début de la fourniture du contenu et de reconnaître la perte de ton droit de rétractation de 14 jours dès que celle-ci commence, dans les conditions de l’article L221-28 du Code de la consommation.'],
    ['Communauté', 'Respecte les autres membres. Les insultes, la publicité, les contenus choquants et la diffusion de données personnelles d’autrui sont interdits. En cas d’abus, un message peut être supprimé ou un accès fermé après avertissement, sauf cas grave. Tu peux supprimer tes publications à tout moment.'],
    ['Santé', 'Les programmes ne remplacent pas un avis médical. Si tu as une blessure ou un problème de santé, consulte un médecin avant de commencer. Arrête l’exercice en cas de douleur vive.'],
    ['Données personnelles', `Le Club utilise ton adresse e-mail, ton prénom, ta progression, tes messages et les informations d’abonnement transmises par Stripe pour faire fonctionner le service. Les données des membres sont hébergées chez Supabase dans l’Union européenne et ne sont pas vendues. Pour les consulter, les rectifier ou les supprimer, écris à ${contact}.`],
    ['Litiges', `Le droit français s’applique. En cas de difficulté, écris d’abord à ${contact}. Si le litige persiste, tu peux saisir gratuitement le médiateur de la consommation.<br>Médiateur · ${missing}`]
  ]
}
