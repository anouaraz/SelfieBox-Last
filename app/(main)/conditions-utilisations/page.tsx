"use client"

import { motion } from "framer-motion"
import { Globe, Users, Eye, Lock, AlertTriangle, HelpCircle } from "lucide-react"
import Link from "next/link"

export default function ConditionsUtilisation() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <div className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/20 to-transparent opacity-60"></div>
        <div className="w-[80%] mx-auto pt-20 pb-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Conditions{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                d&apos;Utilisation
              </span>
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Les règles d&apos;utilisation de notre site web pour une expérience optimale et sécurisée
            </p>
          </motion.div>
        </div>

        {/* Navigation Pills */}
        <div className="w-[80%] mx-auto pb-8 relative z-50">
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/conditions-generales"
              className="bg-[#2a2e35] text-white px-8 py-3 rounded-full font-medium hover:bg-gray-700 hover:scale-105 active:scale-95 transition-all cursor-pointer relative z-50"
            >
              Conditions Générales
            </Link>
            <Link
              href="/conditions-utilisation"
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-3 rounded-full font-medium hover:shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer relative z-50"
            >
              Conditions d&apos;Utilisation
            </Link>
            <Link
              href="/confidentialite"
              className="bg-[#2a2e35] text-white px-8 py-3 rounded-full font-medium hover:bg-gray-700 hover:scale-105 active:scale-95 transition-all cursor-pointer relative z-50"
            >
              Confidentialité
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-[80%] mx-auto pb-20">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid gap-12">
          {/* Introduction */}
          <motion.section variants={itemVariants} className="relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-amber-400 to-orange-500 rounded-full"></div>
            <div className="pl-6">
              <p className="text-gray-300 leading-relaxed">
                Bienvenue sur le site web de PixLab. En accédant à ce site, vous acceptez de vous conformer aux
                présentes Conditions d&apos;Utilisation, à notre Politique de Confidentialité et à toutes les lois et
                réglementations applicables. Si vous n&apos;acceptez pas ces conditions, veuillez ne pas utiliser notre
                site.
              </p>
            </div>
          </motion.section>

          {/* Section 1 */}
          <motion.section variants={itemVariants}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg mb-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-start gap-4">
                <Globe className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">1. Utilisation du Site</h2>
                  <p className="text-gray-300 mb-4">
                    Le site web de PixLab a pour objectif de vous informer sur nos solutions interactives et de vous
                    permettre de nous contacter pour vos projets. En utilisant notre site, vous vous engagez à :
                  </p>
                  <ul className="list-disc pl-5 text-gray-300 space-y-2">
                    <li>Utiliser le site conformément à sa destination et de manière légale</li>
                    <li>Ne pas tenter d&apos;accéder à des zones restreintes du site</li>
                    <li>Ne pas perturber le fonctionnement normal du site</li>
                    <li>Ne pas utiliser le site pour diffuser des contenus illicites ou préjudiciables</li>
                  </ul>
                  <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 mt-4">
                    <p className="text-amber-400 font-medium mb-2">Note importante :</p>
                    <p className="text-gray-300">
                      Notre site utilise des technologies modernes pour une expérience optimale. Nous recommandons
                      d&apos;utiliser la dernière version de votre navigateur pour profiter pleinement de toutes les
                      fonctionnalités.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 2 */}
          <motion.section variants={itemVariants}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg mb-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-start gap-4">
                <Eye className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">2. Contenu et Propriété Intellectuelle</h2>
                  <p className="text-gray-300 mb-4">
                    L&apos;ensemble du contenu présent sur le site de PixLab (textes, images, logos, vidéos, design,
                    code source, etc.) est protégé par les lois sur la propriété intellectuelle. Ces éléments sont la
                    propriété exclusive de PixLab ou de ses partenaires.
                  </p>
                  <p className="text-gray-300 mb-4">
                    Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des
                    éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans autorisation
                    préalable écrite de PixLab.
                  </p>
                  <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-4 rounded-lg mt-4">
                    <h3 className="font-bold text-white mb-2">Ce que vous pouvez faire :</h3>
                    <ul className="list-disc pl-5 text-gray-300 space-y-1">
                      <li>Consulter le site à des fins personnelles ou professionnelles</li>
                      <li>Partager les liens vers nos pages</li>
                      <li>Citer brièvement notre contenu en mentionnant la source</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 3 */}
          <motion.section variants={itemVariants}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg mb-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-start gap-4">
                <Users className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">3. Comptes Utilisateurs et Formulaires</h2>
                  <p className="text-gray-300 mb-4">
                    Certaines fonctionnalités de notre site peuvent nécessiter la création d&apos;un compte ou
                    l&apos;utilisation de formulaires de contact. Dans ce cadre :
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        1
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Exactitude des informations</p>
                        <p>
                          Vous vous engagez à fournir des informations exactes, à jour et complètes lors de votre
                          inscription ou de l&apos;utilisation de nos formulaires.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        2
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Sécurité du compte</p>
                        <p>
                          Vous êtes responsable de la confidentialité de votre mot de passe et de toutes les activités
                          qui se déroulent sous votre compte.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        3
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Communications</p>
                        <p>
                          En utilisant nos formulaires, vous acceptez de recevoir des communications électroniques de
                          notre part concernant votre demande.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 4 */}
          <motion.section variants={itemVariants}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg mb-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-start gap-4">
                <Lock className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">4. Cookies et Technologies de Suivi</h2>
                  <p className="text-gray-300 mb-4">
                    Notre site utilise des cookies et d&apos;autres technologies de suivi pour améliorer votre
                    expérience de navigation, analyser l&apos;utilisation du site et personnaliser le contenu. En
                    utilisant notre site, vous consentez à l&apos;utilisation de ces technologies conformément à notre
                    Politique de Confidentialité.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mt-6">
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                      <h3 className="font-bold text-white mb-2">Types de cookies utilisés :</h3>
                      <ul className="list-disc pl-5 text-gray-300 space-y-1">
                        <li>Cookies essentiels au fonctionnement</li>
                        <li>Cookies analytiques et de performance</li>
                        <li>Cookies de personnalisation</li>
                        <li>Cookies publicitaires et de ciblage</li>
                      </ul>
                    </div>
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                      <h3 className="font-bold text-white mb-2">Gestion des cookies :</h3>
                      <p className="text-gray-300">
                        Vous pouvez gérer vos préférences en matière de cookies via notre bannière de consentement ou en
                        modifiant les paramètres de votre navigateur. Notez que la désactivation de certains cookies
                        peut affecter votre expérience sur le site.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 5 */}
          <motion.section variants={itemVariants}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg mb-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-start gap-4">
                <AlertTriangle className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">5. Limitation de Responsabilité</h2>
                  <p className="text-gray-300 mb-4">
                    Les informations présentes sur le site de PixLab sont fournies à titre informatif. Bien que nous
                    nous efforcions de maintenir le site à jour et d&apos;assurer l&apos;exactitude des informations qui
                    y sont présentées, nous ne pouvons garantir l&apos;absence d&apos;erreurs ou d&apos;omissions.
                  </p>
                  <p className="text-gray-300 mb-4">PixLab décline toute responsabilité concernant :</p>
                  <ul className="list-disc pl-5 text-gray-300 space-y-2">
                    <li>Les interruptions temporaires d&apos;accès au site pour maintenance ou mise à jour</li>
                    <li>Les problèmes techniques indépendants de notre volonté</li>
                    <li>L&apos;utilisation ou l&apos;interprétation des informations disponibles sur le site</li>
                    <li>
                      Les dommages directs ou indirects résultant de l&apos;accès ou de l&apos;utilisation du site
                    </li>
                  </ul>
                  <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-4 rounded-lg mt-4">
                    <p className="text-gray-300">
                      Notre site peut contenir des liens vers des sites externes. PixLab n&apos;exerce aucun contrôle
                      sur le contenu de ces sites et décline toute responsabilité quant à leur contenu ou à leur
                      politique de confidentialité.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 6 */}
          <motion.section variants={itemVariants}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-start gap-4">
                <HelpCircle className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">6. Modifications et Droit Applicable</h2>
                  <p className="text-gray-300 mb-4">
                    PixLab se réserve le droit de modifier les présentes Conditions d&apos;Utilisation à tout moment.
                    Les modifications entrent en vigueur dès leur publication sur le site. Nous vous encourageons à
                    consulter régulièrement cette page pour rester informé des mises à jour.
                  </p>
                  <p className="text-gray-300 mb-4">
                    Les présentes Conditions d&apos;Utilisation sont régies par le droit français. Tout litige relatif à
                    l&apos;interprétation ou à l&apos;exécution de ces conditions relèvera de la compétence exclusive
                    des tribunaux français.
                  </p>
                  <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-4 rounded-lg mt-4">
                    <p className="text-gray-300">
                      Pour toute question concernant nos Conditions d&apos;Utilisation, veuillez nous contacter à
                      l&apos;adresse suivante : <span className="text-orange-400">contact@pixlab.fr</span>
                    </p>
                  </div>
                  <p className="text-gray-400 text-sm mt-6">Dernière mise à jour : 1er mai 2025</p>
                </div>
              </div>
            </div>
          </motion.section>
        </motion.div>
      </div>
    </div>
  )
}
