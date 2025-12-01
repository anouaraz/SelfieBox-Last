"use client"

import { motion } from "framer-motion"
import { Shield, FileText, CheckCircle, AlertCircle, HelpCircle } from "lucide-react"
import Link from "next/link"

export default function ConditionsGenerales() {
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
                Générales
              </span>
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Nos engagements et responsabilités pour vous offrir une expérience interactive exceptionnelle
            </p>
          </motion.div>
        </div>

        {/* Navigation Pills */}
        <div className="w-[80%] mx-auto pb-8 relative z-50">
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/conditions-generales"
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-3 rounded-full font-medium hover:shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer relative z-50"
            >
              Conditions Générales
            </Link>
            <Link
              href="/conditions-utilisations"
              className="bg-[#2a2e35] text-white px-8 py-3 rounded-full font-medium hover:bg-gray-700 hover:scale-105 active:scale-95 transition-all cursor-pointer relative z-50"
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
                Bienvenue dans les Conditions Générales de PixLab, en vigueur à partir du 1er mai 2025. Ce document
                définit les termes et conditions régissant notre relation commerciale et l&apos;utilisation de nos
                services interactifs. Nous vous invitons à lire attentivement ces conditions avant toute collaboration
                avec notre entreprise.
              </p>
            </div>
          </motion.section>

          {/* Section 1 */}
          <motion.section variants={itemVariants}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg mb-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-start gap-4">
                <Shield className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">1. Définitions et Interprétation</h2>
                  <p className="text-gray-300 mb-4">
                    Dans le cadre des présentes Conditions Générales, les termes suivants auront la signification qui
                    leur est attribuée ci-dessous :
                  </p>
                  <ul className="list-disc pl-5 text-gray-300 space-y-2">
                    <li>
                      <strong className="text-orange-400">PixLab</strong> : désigne notre société, spécialisée dans la
                      conception, la fourniture et l&apos;installation de solutions interactives.
                    </li>
                    <li>
                      <strong className="text-orange-400">Client</strong> : désigne toute personne physique ou morale
                      qui commande nos produits ou services.
                    </li>
                    <li>
                      <strong className="text-orange-400">Matériel Interactif</strong> : désigne les écrans tactiles,
                      bornes interactives, totems et autres dispositifs fournis par PixLab.
                    </li>
                    <li>
                      <strong className="text-orange-400">Services</strong> : désigne l&apos;ensemble des prestations
                      proposées par PixLab, incluant la conception, l&apos;installation, la maintenance et le support
                      technique.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 2 */}
          <motion.section variants={itemVariants}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg mb-8 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-start gap-4">
                <FileText className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">2. Application des Conditions Générales</h2>
                  <p className="text-gray-300 mb-4">
                    Les présentes Conditions Générales s&apos;appliquent à toutes les transactions effectuées avec
                    PixLab et prévalent sur tout autre document du Client. Toute commande de produits ou services
                    implique l&apos;acceptation sans réserve par le Client des présentes Conditions Générales.
                  </p>
                  <p className="text-gray-300 mb-4">
                    PixLab se réserve le droit de modifier ses Conditions Générales à tout moment. Les nouvelles
                    Conditions Générales s&apos;appliqueront à toute nouvelle commande, mais n&apos;affecteront pas les
                    commandes en cours d&apos;exécution.
                  </p>
                  <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 mt-4">
                    <p className="text-amber-400 font-medium mb-2">Important :</p>
                    <p className="text-gray-300">
                      En passant commande auprès de PixLab, vous reconnaissez avoir pris connaissance des présentes
                      Conditions Générales et les accepter sans réserve.
                    </p>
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
                <CheckCircle className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">3. Commandes et Processus de Livraison</h2>
                  <p className="text-gray-300 mb-4">
                    Conformément à notre processus en 6 étapes, voici comment se déroule notre collaboration :
                  </p>
                  <ol className="space-y-4 text-gray-300">
                    <li className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        1
                      </div>
                      <div>
                        <h3 className="font-bold text-white">CHOISISSEZ votre matériel et application</h3>
                        <p>
                          Nous établissons ensemble un devis détaillé correspondant à vos besoins spécifiques. Ce devis
                          reste valable pendant 30 jours à compter de sa date d&apos;émission.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        2
                      </div>
                      <div>
                        <h3 className="font-bold text-white">PERSONNALISEZ graphiquement votre matériel</h3>
                        <p>
                          Après acceptation du devis, nous vous accompagnons dans la personnalisation de votre solution.
                          Un acompte de 30% est requis pour initier cette phase.
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        3
                      </div>
                      <div>
                        <h3 className="font-bold text-white">RÉCEPTIONNEZ le(s) produit(s) sur site</h3>
                        <p>
                          Les délais de livraison sont donnés à titre indicatif. PixLab s&apos;engage à respecter au
                          mieux ces délais mais ne pourra être tenu responsable des retards indépendants de sa volonté.
                        </p>
                      </div>
                    </li>
                  </ol>
                  <div className="mt-4 text-gray-300">
                    <p>
                      Les étapes 4 à 6 (installation, maintenance et retour) sont détaillées dans nos conditions de
                      service spécifiques.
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
                <AlertCircle className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">4. Garanties et Responsabilités</h2>
                  <p className="text-gray-300 mb-4">
                    PixLab garantit que tous les produits fournis sont conformes aux spécifications convenues et exempts
                    de défauts de fabrication. Cette garantie est valable pour une période de 12 mois à compter de la
                    date de livraison.
                  </p>
                  <p className="text-gray-300 mb-4">
                    Notre responsabilité se limite au remplacement ou à la réparation des produits défectueux. PixLab ne
                    pourra en aucun cas être tenu responsable des dommages indirects ou consécutifs, tels que la perte
                    de données, de revenus ou d&apos;opportunités commerciales.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mt-6">
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                      <h3 className="font-bold text-white mb-2">Ce qui est couvert :</h3>
                      <ul className="list-disc pl-5 text-gray-300 space-y-1">
                        <li>Défauts de fabrication</li>
                        <li>Dysfonctionnements matériels</li>
                        <li>Problèmes logiciels d&apos;origine</li>
                        <li>Support technique à distance</li>
                      </ul>
                    </div>
                    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                      <h3 className="font-bold text-white mb-2">Ce qui n&apos;est pas couvert :</h3>
                      <ul className="list-disc pl-5 text-gray-300 space-y-1">
                        <li>Dommages causés par une mauvaise utilisation</li>
                        <li>Usure normale</li>
                        <li>Modifications non autorisées</li>
                        <li>Dommages causés par des facteurs externes</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 5 */}
          <motion.section variants={itemVariants}>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-start gap-4">
                <HelpCircle className="text-orange-500 w-8 h-8 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4 text-white">5. Dispositions Finales</h2>
                  <p className="text-gray-300 mb-4">
                    Les présentes Conditions Générales sont régies par le droit français. Tout litige relatif à leur
                    interprétation ou à leur exécution relèvera de la compétence exclusive des tribunaux de Paris.
                  </p>
                  <p className="text-gray-300 mb-4">
                    Si une disposition des présentes Conditions Générales est jugée invalide ou inapplicable, les autres
                    dispositions resteront en vigueur. La disposition invalide sera remplacée par une disposition valide
                    se rapprochant le plus possible de l&apos;intention originale.
                  </p>
                  <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-4 rounded-lg mt-4">
                    <p className="text-gray-300">
                      Pour toute question concernant nos Conditions Générales, veuillez nous contacter à l&apos;adresse
                      suivante : <span className="text-orange-400">contact@pixlab.fr</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        </motion.div>
      </div>
    </div>
  )
}
