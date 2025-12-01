"use client"

import { motion } from "framer-motion"
import { Shield, Database, UserCheck, Share2, Settings, HelpCircle } from "lucide-react"
import Link from "next/link"

export default function Confidentialite() {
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
              Politique de{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Confidentialité
              </span>
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Comment nous protégeons vos données et respectons votre vie privée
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
              className="bg-[#2a2e35] text-white px-8 py-3 rounded-full font-medium hover:bg-gray-700 hover:scale-105 active:scale-95 transition-all cursor-pointer relative z-50"
            >
              Conditions d&apos;Utilisation
            </Link>
            <Link
              href="/confidentialite"
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-3 rounded-full font-medium hover:shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer relative z-50"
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
                Chez PixLab, nous accordons une importance capitale à la protection de vos données personnelles. Notre
                Politique de Confidentialité explique comment nous collectons, utilisons, partageons et protégeons vos
                informations lorsque vous visitez notre site web ou utilisez nos services. Cette politique est conforme
                au Règlement Général sur la Protection des Données (RGPD) et à la législation française en vigueur.
              </p>
            </div>
          </motion.section>

          {/* Section 1 */}
          <motion.section variants={itemVariants}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg mb-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-start gap-4">
                <Database className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">1. Collecte des Données</h2>
                  <p className="text-gray-300 mb-4">
                    Nous collectons différents types d&apos;informations lorsque vous interagissez avec notre site web
                    ou nos services. Ces informations peuvent inclure :
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                      <h3 className="font-bold text-white mb-2">Données que vous nous fournissez :</h3>
                      <ul className="list-disc pl-5 text-gray-300 space-y-1">
                        <li>Informations de contact (nom, email, téléphone)</li>
                        <li>Informations professionnelles (entreprise, fonction)</li>
                        <li>Contenu de vos messages et demandes</li>
                        <li>Préférences concernant nos produits et services</li>
                      </ul>
                    </div>
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                      <h3 className="font-bold text-white mb-2">Données collectées automatiquement :</h3>
                      <ul className="list-disc pl-5 text-gray-300 space-y-1">
                        <li>Adresse IP et données de localisation</li>
                        <li>Type d&apos;appareil et navigateur utilisés</li>
                        <li>Pages visitées et interactions sur le site</li>
                        <li>Cookies et technologies similaires</li>
                      </ul>
                    </div>
                  </div>
                  <p className="text-gray-300">
                    Conformément à notre processus en 6 étapes, la collecte de vos données intervient principalement
                    lors des phases de consultation et de personnalisation, afin de vous offrir une expérience adaptée à
                    vos besoins.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 2 */}
          <motion.section variants={itemVariants}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg mb-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-start gap-4">
                <UserCheck className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">2. Utilisation des Données</h2>
                  <p className="text-gray-300 mb-4">
                    Nous utilisons vos donn��es personnelles pour les finalités suivantes :
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        1
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Fournir nos services</p>
                        <p>
                          Traiter vos demandes, vous présenter nos solutions interactives et personnaliser votre
                          expérience selon vos besoins spécifiques.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        2
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Communication</p>
                        <p>
                          Vous contacter concernant vos demandes, vous informer sur nos services et vous envoyer des
                          informations importantes relatives à votre compte ou à nos conditions.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        3
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Amélioration de nos services</p>
                        <p>
                          Analyser l&apos;utilisation de notre site pour améliorer nos fonctionnalités, développer de
                          nouveaux produits et optimiser l&apos;expérience utilisateur.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        4
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Marketing et prospection</p>
                        <p>
                          Vous proposer des contenus et offres pertinents en fonction de vos intérêts (avec votre
                          consentement préalable lorsque la loi l&apos;exige).
                        </p>
                      </div>
                    </div>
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
                <Share2 className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">3. Partage des Données</h2>
                  <p className="text-gray-300 mb-4">
                    PixLab s&apos;engage à ne pas vendre vos données personnelles. Nous pouvons toutefois les partager
                    dans les circonstances suivantes :
                  </p>
                  <ul className="list-disc pl-5 text-gray-300 space-y-2">
                    <li>
                      <span className="font-medium text-white">Prestataires de services</span> : Nous collaborons avec
                      des entreprises tierces qui nous aident à exploiter notre site et à fournir nos services
                      (hébergement, analyse de données, traitement des paiements, service client).
                    </li>
                    <li>
                      <span className="font-medium text-white">Partenaires commerciaux</span> : Avec votre consentement,
                      nous pouvons partager vos informations avec des partenaires sélectionnés pour vous proposer des
                      produits ou services complémentaires.
                    </li>
                    <li>
                      <span className="font-medium text-white">Obligations légales</span> : Nous pouvons divulguer vos
                      informations si la loi l&apos;exige ou si nous estimons de bonne foi que cette divulgation est
                      nécessaire pour protéger nos droits, votre sécurité ou celle d&apos;autrui.
                    </li>
                  </ul>
                  <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-4 rounded-lg mt-4">
                    <p className="text-gray-300">
                      Tous nos prestataires et partenaires sont soumis à des obligations strictes de confidentialité et
                      de protection des données, conformément à la réglementation en vigueur.
                    </p>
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
                <Shield className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">4. Protection des Données</h2>
                  <p className="text-gray-300 mb-4">
                    La sécurité de vos données est notre priorité. Nous mettons en œuvre des mesures techniques et
                    organisationnelles appropriées pour protéger vos informations contre tout accès non autorisé,
                    altération, divulgation ou destruction.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mt-6">
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                      <h3 className="font-bold text-white mb-2">Mesures de sécurité :</h3>
                      <ul className="list-disc pl-5 text-gray-300 space-y-1">
                        <li>Chiffrement des données sensibles</li>
                        <li>Protocoles de sécurité avancés (HTTPS)</li>
                        <li>Contrôles d&apos;accès stricts</li>
                        <li>Audits de sécurité réguliers</li>
                        <li>Formation de notre personnel</li>
                      </ul>
                    </div>
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                      <h3 className="font-bold text-white mb-2">Conservation des données :</h3>
                      <p className="text-gray-300">
                        Nous conservons vos données personnelles uniquement pendant la durée nécessaire à la réalisation
                        des finalités pour lesquelles elles ont été collectées, ou pour nous conformer à nos obligations
                        légales.
                      </p>
                      <p className="text-gray-300 mt-2">
                        Les durées de conservation spécifiques varient selon le type de données et leur finalité.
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
                <Settings className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">5. Vos Droits</h2>
                  <p className="text-gray-300 mb-4">
                    Conformément au RGPD et à la législation française, vous disposez de plusieurs droits concernant vos
                    données personnelles :
                  </p>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        1
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Droit d&apos;accès et de rectification</p>
                        <p>
                          Vous pouvez demander à accéder à vos données personnelles et à les corriger si elles sont
                          inexactes.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        2
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Droit à l&apos;effacement</p>
                        <p>
                          Vous pouvez demander la suppression de vos données personnelles dans certaines circonstances.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        3
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Droit à la limitation du traitement</p>
                        <p>
                          Vous pouvez demander que nous limitions le traitement de vos données dans certaines
                          circonstances.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        4
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Droit à la portabilité des données</p>
                        <p>
                          Vous pouvez demander à recevoir vos données dans un format structuré et couramment utilisé.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        5
                      </div>
                      <div className="text-gray-300">
                        <p className="font-medium text-white">Droit d&apos;opposition</p>
                        <p>
                          Vous pouvez vous opposer au traitement de vos données, notamment à des fins de marketing
                          direct.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-4 rounded-lg">
                    <p className="text-gray-300">
                      Pour exercer ces droits, veuillez nous contacter à l&apos;adresse{" "}
                      <span className="text-orange-400">privacy@pixlab.fr</span> ou par courrier à notre adresse
                      postale. Nous nous efforcerons de répondre à votre demande dans un délai d&apos;un mois.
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
                  <h2 className="text-2xl font-bold mb-4 text-white">6. Modifications et Contact</h2>
                  <p className="text-gray-300 mb-4">
                    Nous pouvons mettre à jour notre Politique de Confidentialité de temps à autre pour refléter les
                    changements dans nos pratiques ou pour d&apos;autres raisons opérationnelles, légales ou
                    réglementaires. Nous vous encourageons à consulter régulièrement cette page pour rester informé des
                    modifications.
                  </p>
                  <p className="text-gray-300 mb-4">
                    Si vous avez des questions concernant notre Politique de Confidentialité ou la manière dont nous
                    traitons vos données personnelles, n&apos;hésitez pas à nous contacter :
                  </p>
                  <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 mb-4">
                    <h3 className="font-bold text-white mb-2">Coordonnées du responsable de traitement :</h3>
                    <p className="text-gray-300">PixLab SAS</p>
                    <p className="text-gray-300">123 Avenue de l&apos;Innovation</p>
                    <p className="text-gray-300">75001 Paris, France</p>
                    <p className="text-gray-300">
                      Email : <span className="text-orange-400">privacy@pixlab.fr</span>
                    </p>
                    <p className="text-gray-300">Téléphone : +33 1 23 45 67 89</p>
                  </div>
                  <p className="text-gray-300">
                    Vous avez également le droit d&apos;introduire une réclamation auprès de la Commission Nationale de
                    l&apos;Informatique et des Libertés (CNIL) si vous estimez que le traitement de vos données
                    personnelles constitue une violation du RGPD.
                  </p>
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
