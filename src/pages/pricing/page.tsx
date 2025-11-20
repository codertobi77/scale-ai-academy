
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '../../components/base/Navigation';
import Footer from '../../components/base/Footer';

export default function Pricing() {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedPlan, setSelectedPlan] = useState('');

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      description: "Parfait pour débuter avec l'IA générative",
      monthlyPrice: 0,
      yearlyPrice: 0,
      popular: false,
      features: [
        'Accès aux cours de base',
        '3 projets guidés',
        'Simulateur de prompt limité',
        'Support communauté',
        'Certificats de base',
        '5 templates IA gratuits',
      ],
      limitations: [
        "Pas d'accès aux cours avancés",
        'Support par email uniquement',
        'Pas de projets personnalisés',
      ],
      color: 'gray',
    },
    {
      id: 'pro',
      name: 'Pro',
      description: "Pour les professionnels qui veulent maîtriser l'IA",
      monthlyPrice: 29,
      yearlyPrice: 290,
      popular: true,
      features: [
        'Accès à tous les cours',
        'Projets illimités',
        'Simulateur de prompt avancé',
        'Support prioritaire',
        'Certificats professionnels',
        '50+ templates IA premium',
        'Accès aux webinaires exclusifs',
        'Mentorat mensuel',
        'API personnalisée',
      ],
      limitations: [],
      color: 'indigo',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Solution complète pour les équipes et entreprises',
      monthlyPrice: 99,
      yearlyPrice: 990,
      popular: false,
      features: [
        'Tout du plan Pro',
        'Formations équipe personnalisées',
        'Déploiement on-premise',
        'Support 24/7 dédié',
        'Intégrations entreprise',
        'Analytics avancés',
        'Gestion multi-utilisateurs',
        'SLA garanti',
        'Consultation stratégique IA',
      ],
      limitations: [],
      color: 'purple',
    },
  ];

  const faqs = [
    {
      question: 'Puis-je changer de plan à tout moment ?',
      answer:
        'Oui, vous pouvez upgrader ou downgrader votre plan à tout moment. Les changements prennent effet immédiatement et nous ajustons la facturation au prorata.',
    },
    {
      question: "Y a-t-il une période d'essai gratuite ?",
      answer:
        "Oui, tous les plans payants incluent une période d'essai gratuite de 14 jours. Aucune carte de crédit n'est requise pour commencer.",
    },
    {
      question: "Que se passe-t-il si j'annule mon abonnement ?",
      answer:
        "Vous gardez l'accès à votre plan jusqu'à la fin de votre période de facturation. Vos projets et certificats restent accessibles.",
    },
    {
      question: 'Proposez-vous des réductions pour les étudiants ?',
      answer:
        "Oui, nous offrons 50% de réduction sur tous les plans pour les étudiants avec une adresse email éducative valide.",
    },
    {
      question: 'Les prix incluent-ils la TVA ?',
      answer:
        'Les prix affichés sont hors taxes. La TVA sera ajoutée selon votre localisation lors du paiement.',
    },
  ];

  const getPrice = (plan: any) => {
    return billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
  };

  // Safely calculate savings for yearly plans.
  const getSavings = (plan: any) => {
    if (plan.monthlyPrice === 0) return 0;
    // Guard against unexpected division by zero.
    const annualFromMonthly = plan.monthlyPrice * 12;
    if (annualFromMonthly === 0) return 0;
    const savingsPercent = ((annualFromMonthly - plan.yearlyPrice) / annualFromMonthly) * 100;
    return Math.round(savingsPercent);
  };

  const getPlanColor = (color: string) => {
    switch (color) {
      case 'indigo':
        return {
          bg: 'bg-indigo-50',
          border: 'border-indigo-200',
          button: 'bg-indigo-600 hover:bg-indigo-700',
          text: 'text-indigo-600',
        };
      case 'purple':
        return {
          bg: 'bg-purple-50',
          border: 'border-purple-200',
          button: 'bg-purple-600 hover:bg-purple-700',
          text: 'text-purple-600',
        };
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          button: 'bg-gray-600 hover:bg-gray-700',
          text: 'text-gray-600',
        };
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Plans d'Abonnement</h1>
          <p className="text-lg sm:text-xl text-indigo-100 max-w-3xl mx-auto">
            Choisissez le plan qui correspond à vos besoins et accélérez votre apprentissage de l'IA
          </p>
        </div>
      </section>

      {/* Billing Toggle */}
      <section className="py-6 lg:py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 lg:px-6 py-2 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Mensuel
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-4 lg:px-6 py-2 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base ${
                  billingCycle === 'yearly'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Annuel
                <span className="ml-2 px-1.5 lg:px-2 py-0.5 lg:py-1 bg-green-100 text-green-800 text-xs rounded-full">
                  -17%
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan) => {
              const colors = getPlanColor(plan.color);
              const price = getPrice(plan);
              const savings = getSavings(plan);

              return (
                <div
                  key={plan.id}
                  className={`relative rounded-2xl shadow-lg overflow-hidden ${
                    plan.popular
                      ? 'ring-2 ring-indigo-500 transform scale-100 lg:scale-105'
                      : 'border border-gray-200'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <span className="bg-indigo-500 text-white px-3 lg:px-4 py-1 rounded-full text-xs lg:text-sm font-medium">
                        Plus Populaire
                      </span>
                    </div>
                  )}

                  <div className={`${colors.bg} p-6 lg:p-8`}>
                    <div className="text-center">
                      <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <p className="text-gray-600 mb-4 lg:mb-6 text-sm lg:text-base">{plan.description}</p>

                      <div className="mb-4 lg:mb-6">
                        <div className="flex items-baseline justify-center">
                          <span className="text-4xl lg:text-5xl font-bold text-gray-900">{price}€</span>
                          <span className="text-gray-600 ml-2 text-sm lg:text-base">
                            /{billingCycle === 'monthly' ? 'mois' : 'an'}
                          </span>
                        </div>
                        {billingCycle === 'yearly' && savings > 0 && (
                          <p className="text-green-600 text-xs lg:text-sm mt-2">
                            Économisez {savings}% avec le plan annuel
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() => setSelectedPlan(plan.id)}
                        className={`w-full ${colors.button} text-white py-2.5 lg:py-3 px-4 lg:px-6 rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base`}
                      >
                        {price === 0 ? 'Commencer Gratuitement' : 'Essai Gratuit 14 Jours'}
                      </button>
                    </div>
                  </div>

                  <div className="bg-white p-6 lg:p-8">
                    <h4 className="font-semibold text-gray-900 mb-4 text-sm lg:text-base">
                      Fonctionnalités incluses :
                    </h4>
                    <ul className="space-y-2 lg:space-y-3 mb-4 lg:mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <i className="ri-check-line text-green-500 mr-2 lg:mr-3 mt-0.5 flex-shrink-0"></i>
                          <span className="text-gray-600 text-xs lg:text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {plan.limitations.length > 0 && (
                      <>
                        <h4 className="font-semibold text-gray-900 mb-4 text-sm lg:text-base">
                          Limitations :
                        </h4>
                        <ul className="space-y-2 lg:space-y-3">
                          {plan.limitations.map((limitation, index) => (
                            <li key={index} className="flex items-start">
                              <i className="ri-close-line text-red-500 mr-2 lg:mr-3 mt-0.5 flex-shrink-0"></i>
                              <span className="text-gray-600 text-xs lg:text-sm">{limitation}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Comparaison Détaillée</h2>
            <p className="text-base lg:text-lg text-gray-600">
              Trouvez le plan qui correspond parfaitement à vos besoins
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 lg:py-4 px-3 lg:px-6 font-semibold text-gray-900 text-sm lg:text-base">
                    Fonctionnalités
                  </th>
                  <th className="text-center py-3 lg:py-4 px-3 lg:px-6 font-semibold text-gray-900 text-sm lg:text-base">
                    Starter
                  </th>
                  <th className="text-center py-3 lg:py-4 px-3 lg:px-6 font-semibold text-gray-900 text-sm lg:text-base">
                    Pro
                  </th>
                  <th className="text-center py-3 lg:py-4 px-3 lg:px-6 font-semibold text-gray-900 text-sm lg:text-base">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    feature: 'Cours de base',
                    starter: true,
                    pro: true,
                    enterprise: true,
                  },
                  {
                    feature: 'Cours avancés',
                    starter: false,
                    pro: true,
                    enterprise: true,
                  },
                  {
                    feature: 'Projets guidés',
                    starter: '3',
                    pro: 'Illimités',
                    enterprise: 'Illimités',
                  },
                  {
                    feature: 'Simulateur de prompt',
                    starter: 'Limité',
                    pro: 'Avancé',
                    enterprise: 'Avancé',
                  },
                  {
                    feature: 'Templates IA',
                    starter: '5',
                    pro: '50+',
                    enterprise: '50+',
                  },
                  {
                    feature: 'Support',
                    starter: 'Communauté',
                    pro: 'Prioritaire',
                    enterprise: '24/7',
                  },
                  {
                    feature: 'Certificats',
                    starter: 'Base',
                    pro: 'Professionnels',
                    enterprise: 'Professionnels',
                  },
                  {
                    feature: 'API personnalisée',
                    starter: false,
                    pro: true,
                    enterprise: true,
                  },
                  {
                    feature: 'Formation équipe',
                    starter: false,
                    pro: false,
                    enterprise: true,
                  },
                  {
                    feature: 'Analytics avancés',
                    starter: false,
                    pro: false,
                    enterprise: true,
                  },
                ].map((row, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3 lg:py-4 px-3 lg:px-6 font-medium text-gray-900 text-sm lg:text-base">
                      {row.feature}
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-6 text-center">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? (
                          <i className="ri-check-line text-green-500"></i>
                        ) : (
                          <i className="ri-close-line text-red-500"></i>
                        )
                      ) : (
                        <span className="text-gray-600 text-sm lg:text-base">{row.starter}</span>
                      )}
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-6 text-center">
                      {typeof row.pro === 'boolean' ? (
                        row.pro ? (
                          <i className="ri-check-line text-green-500"></i>
                        ) : (
                          <i className="ri-close-line text-red-500"></i>
                        )
                      ) : (
                        <span className="text-gray-600 text-sm lg:text-base">{row.pro}</span>
                      )}
                    </td>
                    <td className="py-3 lg:py-4 px-3 lg:px-6 text-center">
                      {typeof row.enterprise === 'boolean' ? (
                        row.enterprise ? (
                          <i className="ri-check-line text-green-500"></i>
                        ) : (
                          <i className="ri-close-line text-red-500"></i>
                        )
                      ) : (
                        <span className="text-gray-600 text-sm lg:text-base">{row.enterprise}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 lg:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Ce que disent nos abonnés</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                name: 'Sarah Dubois',
                role: 'Data Scientist',
                plan: 'Pro',
                comment:
                  "Le plan Pro m'a permis de maîtriser l'IA générative en quelques mois. Les projets pratiques sont excellents !",
                rating: 5,
              },
              {
                name: 'Marc Laurent',
                role: 'CTO Startup',
                plan: 'Enterprise',
                comment:
                  "Formation d'équipe exceptionnelle. Nos développeurs sont maintenant autonomes sur l'IA générative.",
                rating: 5,
              },
              {
                name: 'Julie Martin',
                role: 'Consultante',
                plan: 'Pro',
                comment:
                  "ROI incroyable ! J'ai pu proposer de nouveaux services IA à mes clients grâce à cette formation.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-4 lg:p-6 rounded-xl shadow-sm">
                <div className="flex items-center mb-4">
                  <img
                    src={`https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20${encodeURIComponent(
                      testimonial.name.split(' ')[0]
                    )}%20with%20confident%20smile%20and%20modern%20office%20background%2C%20headshot%20style&width=50&height=50&seq=testimonial-pricing-${index}&orientation=squarish`}
                    alt={testimonial.name}
                    className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover mr-3 lg:mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm lg:text-base">{testimonial.name}</h4>
                    <p className="text-gray-600 text-xs lg:text-sm">{testimonial.role}</p>
                    <span className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full">
                      Plan {testimonial.plan}
                    </span>
                  </div>
                </div>
                <p className="text-gray-700 mb-4 text-sm lg:text-base">"{testimonial.comment}"</p>
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-sm"></i>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Questions Fréquentes</h2>
          </div>

          <div className="space-y-4 lg:space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 lg:p-6">
                <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 text-sm lg:text-base">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4 lg:mb-6">
            Prêt à Commencer Votre Parcours IA ?
          </h2>
          <p className="text-lg sm:text-xl text-indigo-100 mb-6 lg:mb-8">
            Rejoignez plus de 15 000 professionnels qui transforment leur carrière avec l'IA
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/courses')}
              className="bg-white text-indigo-600 px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base"
            >
              Essai Gratuit 14 Jours
            </button>
            <button
              onClick={() => navigate('/community')}
              className="border-2 border-white text-white px-6 lg:px-8 py-3 lg:py-4 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-colors whitespace-nowrap cursor-pointer text-sm lg:text-base"
            >
              Voir la Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
