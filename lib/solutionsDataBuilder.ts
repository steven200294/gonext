interface SolutionItem {
  title: string
  description: string
  detailTitle: string
  detailDescription: string
  detailFeatures: string[]
  smallImage?: { url?: string; alt?: string }
  largeImage?: { url?: string; alt?: string }
  imagePlaceholder: string
  adoptText?: string
}

export function buildPackItems(acf: Record<string, any>): SolutionItem[] {
  return [
    {
      title: acf.pack_1_titre || "Centrale d'alarme",
      description: acf.pack_1_description || "Centrale de contrôle intelligente",
      detailTitle: acf.pack_1_detail_titre || "Centrale d'alarme",
      detailDescription: acf.pack_1_detail_description || "La centrale contrôle le fonctionnement de tous les périphériques (détecteurs et actionneurs) et peut commander les sorties de téléphonie locale, de transmissions d'informations et de mise en/hors service. Compatible avec tous les systèmes et protocoles actuels : GSM/GPRS - IP/ADSL/Fibre...",
      detailFeatures: [
        acf.pack_1_feature_1 || "Nouvelle détails",
        acf.pack_1_feature_2 || "Alarme détectée",
        acf.pack_1_feature_3 || "Autonomie de la batterie 24 heures en cas de coupure de courant",
        acf.pack_1_feature_4 || "",
      ].filter((f: string) => f !== ""),
      smallImage: acf.pack_1_image,
      largeImage: acf.pack_11_image,
      imagePlaceholder: "Image centrale d'alarme",
    },
    {
      title: acf.pack_2_titre || "Détecteur d'ouverture",
      description: acf.pack_2_description || "Protection des accès",
      detailTitle: acf.pack_2_detail_titre || "Détecteur d'ouverture",
      detailDescription: acf.pack_2_detail_description || "Le détecteur d'ouverture surveille les portes et fenêtres de votre domicile. Il détecte immédiatement toute tentative d'effraction et déclenche l'alarme. Installation simple et discrète, fonctionnement sans fil.",
      detailFeatures: [
        acf.pack_2_feature_1 || "Détection immédiate d'ouverture",
        acf.pack_2_feature_2 || "Installation sans fil",
        acf.pack_2_feature_3 || "Autonomie longue durée",
        acf.pack_2_feature_4 || "Design discret et compact",
      ].filter((f: string) => f !== ""),
      smallImage: acf.pack_2_image,
      largeImage: acf.pack_22_image,
      imagePlaceholder: "Image détecteur d'ouverture",
    },
    {
      title: acf.pack_3_titre || "Détecteur de mouvement double technologie",
      description: acf.pack_3_description || "Détection fiable",
      detailTitle: acf.pack_3_detail_titre || "Détecteur de mouvement double technologie",
      detailDescription: acf.pack_3_detail_description || "Utilise deux technologies complémentaires (infrarouge et hyperfréquence) pour une détection ultra-fiable tout en évitant les fausses alarmes. Idéal pour la protection des espaces intérieurs.",
      detailFeatures: [
        acf.pack_3_feature_1 || "Double technologie anti-fausses alarmes",
        acf.pack_3_feature_2 || "Portée de détection optimisée",
        acf.pack_3_feature_3 || "Immunité aux petits animaux",
        acf.pack_3_feature_4 || "Installation murale simple",
      ].filter((f: string) => f !== ""),
      smallImage: acf.pack_3_image,
      largeImage: acf.pack_33_image,
      imagePlaceholder: "Image détecteur de mouvement",
    },
    {
      title: acf.pack_4_titre || "Détecteur de fumée et de chaleur",
      description: acf.pack_4_description || "Sécurité incendie",
      detailTitle: acf.pack_4_detail_titre || "Détecteur de fumée et de chaleur",
      detailDescription: acf.pack_4_detail_description || "Protection incendie avancée qui détecte à la fois la fumée et l'élévation de température. Alerte précoce en cas de début d'incendie, sauvant des vies et des biens.",
      detailFeatures: [
        acf.pack_4_feature_1 || "Détection fumée et chaleur",
        acf.pack_4_feature_2 || "Alerte sonore puissante",
        acf.pack_4_feature_3 || "Test de fonctionnement intégré",
        acf.pack_4_feature_4 || "Conformité normes EN",
      ].filter((f: string) => f !== ""),
      smallImage: acf.pack_4_image,
      largeImage: acf.pack_44_image,
      imagePlaceholder: "Image détecteur de fumée",
    },
    {
      title: acf.pack_5_titre || "Télécommande",
      description: acf.pack_5_description || "Contrôle à distance",
      detailTitle: acf.pack_5_detail_titre || "Télécommande",
      detailDescription: acf.pack_5_detail_description || "Télécommande ergonomique pour activer/désactiver votre système d'alarme en toute simplicité. Portée étendue et boutons d'urgence intégrés.",
      detailFeatures: [
        acf.pack_5_feature_1 || "Activation/désactivation simple",
        acf.pack_5_feature_2 || "Bouton panique intégré",
        acf.pack_5_feature_3 || "Portée jusqu'à 300m",
        acf.pack_5_feature_4 || "Design ergonomique",
      ].filter((f: string) => f !== ""),
      smallImage: acf.pack_5_image,
      largeImage: acf.pack_55_image,
      imagePlaceholder: "Image télécommande",
    },
    {
      title: acf.pack_6_titre || "Sirène intérieure",
      description: acf.pack_6_description || "Alerte sonore",
      detailTitle: acf.pack_6_detail_titre || "Sirène intérieure",
      detailDescription: acf.pack_6_detail_description || "Sirène d'alarme intérieure haute puissance pour dissuader les intrus et alerter le voisinage. Volume ajustable et flashs lumineux intégrés.",
      detailFeatures: [
        acf.pack_6_feature_1 || "Puissance sonore élevée",
        acf.pack_6_feature_2 || "Flashs lumineux intégrés",
        acf.pack_6_feature_3 || "Volume programmable",
        acf.pack_6_feature_4 || "Alimentation autonome",
      ].filter((f: string) => f !== ""),
      smallImage: acf.pack_6_image,
      largeImage: acf.pack_66_image,
      imagePlaceholder: "Image sirène intérieure",
    },
    {
      title: acf.pack_7_titre || "Application mobile",
      description: acf.pack_7_description || "Contrôle smartphone",
      detailTitle: acf.pack_7_detail_titre || "Application mobile",
      detailDescription: acf.pack_7_detail_description || "Contrôlez votre système d'alarme depuis votre smartphone. Recevez des notifications en temps réel, visualisez l'état de votre système et pilotez votre sécurité à distance.",
      detailFeatures: [
        acf.pack_7_feature_1 || "Contrôle total à distance",
        acf.pack_7_feature_2 || "Notifications temps réel",
        acf.pack_7_feature_3 || "Historique des événements",
        acf.pack_7_feature_4 || "Interface intuitive",
      ].filter((f: string) => f !== ""),
      smallImage: acf.pack_7_image,
      largeImage: acf.pack_77_image,
      imagePlaceholder: "Image application mobile",
    },
  ]
}

export function buildPeripheriques(acf: Record<string, any>): SolutionItem[] {
  return [
    {
      title: acf.peripherique_1_titre || "Détecteur double rideau",
      description: acf.peripherique_1_description || "Protection périmétrique",
      detailTitle: acf.peripherique_1_detail_titre || "Le détecteur extérieur double rideau",
      detailDescription: acf.peripherique_1_detail_description || "Le détecteur double rideau permet de protéger un périmètre sans gêner les résidents qui souhaitent profiter de l'extérieur.",
      detailFeatures: [
        acf.peripherique_1_feature_1 || "Protection périmétrique sans gêne",
        acf.peripherique_1_feature_2 || "Technologie double rideau",
        acf.peripherique_1_feature_3 || "Périmètre virtuel invisible",
        acf.peripherique_1_feature_4 || "Résistant aux intempéries",
      ].filter((f: string) => f !== ""),
      smallImage: acf.peripherique_1_image,
      largeImage: acf.peripherique_11_image,
      imagePlaceholder: "Image détecteur double rideau",
      adoptText: acf.peripherique_1_adopt_text || "Adopter en option",
    },
    {
      title: acf.peripherique_2_titre || "Détecteur barrière laser double faisceau",
      description: acf.peripherique_2_description || "Détection précise",
      detailTitle: acf.peripherique_2_detail_titre || "Détecteur barrière laser double faisceau",
      detailDescription: acf.peripherique_2_detail_description || "Système de détection par faisceaux laser invisibles créant une barrière virtuelle.",
      detailFeatures: [
        acf.peripherique_2_feature_1 || "Double faisceau laser invisible",
        acf.peripherique_2_feature_2 || "Portée jusqu'à 200 mètres",
        acf.peripherique_2_feature_3 || "Anti-fausses alarmes",
        acf.peripherique_2_feature_4 || "Résistant aux conditions extérieures",
      ].filter((f: string) => f !== ""),
      smallImage: acf.peripherique_2_image,
      largeImage: acf.peripherique_22_image,
      imagePlaceholder: "Image barrière laser",
      adoptText: acf.peripherique_2_adopt_text || "Adopter en option",
    },
    {
      title: acf.peripherique_3_titre || "Détecteur de bris de glace",
      description: acf.peripherique_3_description || "Protection vitres",
      detailTitle: acf.peripherique_3_detail_titre || "Détecteur de bris de glace",
      detailDescription: acf.peripherique_3_detail_description || "Détecteur acoustique spécialisé dans la détection des bris de verre.",
      detailFeatures: [
        acf.peripherique_3_feature_1 || "Détection acoustique précise",
        acf.peripherique_3_feature_2 || "Spécialisé bris de verre",
        acf.peripherique_3_feature_3 || "Sensibilité réglable",
        acf.peripherique_3_feature_4 || "Installation simple sur châssis",
      ].filter((f: string) => f !== ""),
      smallImage: acf.peripherique_3_image,
      largeImage: acf.peripherique_33_image,
      imagePlaceholder: "Image détecteur bris de glace",
      adoptText: acf.peripherique_3_adopt_text || "Adopter en option",
    },
    {
      title: acf.peripherique_4_titre || "Sirène extérieure",
      description: acf.peripherique_4_description || "Dissuasion externe",
      detailTitle: acf.peripherique_4_detail_titre || "Sirène extérieure",
      detailDescription: acf.peripherique_4_detail_description || "Sirène d'alarme extérieure haute puissance avec flash lumineux intégré.",
      detailFeatures: [
        acf.peripherique_4_feature_1 || "Puissance sonore 120dB",
        acf.peripherique_4_feature_2 || "Flash lumineux intégré",
        acf.peripherique_4_feature_3 || "Boîtier anti-sabotage",
        acf.peripherique_4_feature_4 || "Étanche IP65",
      ].filter((f: string) => f !== ""),
      smallImage: acf.peripherique_4_image,
      largeImage: acf.peripherique_44_image,
      imagePlaceholder: "Image sirène extérieure",
      adoptText: acf.peripherique_4_adopt_text || "Adopter en option",
    },
  ]
}

export function buildConnexionMaison(acf: Record<string, any>): SolutionItem[] {
  return [
    {
      title: acf.connexion_1_titre || "Bouton d'urgence",
      description: acf.connexion_1_description || "Alerte immédiate",
      detailTitle: acf.connexion_1_detail_titre || "Le bouton d'urgence",
      detailDescription: acf.connexion_1_detail_description || "Le bouton d'urgence envoie une notification importante via service de télésurveillance en cas d'incidents.",
      detailFeatures: [
        acf.connexion_1_feature_1 || "Notification immédiate",
        acf.connexion_1_feature_2 || "Service de télésurveillance intégré",
        acf.connexion_1_feature_3 || "Aide pour personnes âgées",
        acf.connexion_1_feature_4 || "Alerte silencieuse discrète",
      ].filter((f: string) => f !== ""),
      smallImage: acf.connexion_1_image,
      largeImage: acf.connexion_11_image,
      imagePlaceholder: "Image bouton d'urgence",
      adoptText: acf.connexion_1_adopt_text || "Adopter en option",
    },
    {
      title: acf.connexion_2_titre || "Prise intelligente",
      description: acf.connexion_2_description || "Domotique",
      detailTitle: acf.connexion_2_detail_titre || "Prise intelligente connectée",
      detailDescription: acf.connexion_2_detail_description || "Prise connectée WiFi permettant de contrôler vos appareils électriques à distance.",
      detailFeatures: [
        acf.connexion_2_feature_1 || "Contrôle à distance via smartphone",
        acf.connexion_2_feature_2 || "Programmation automatique",
        acf.connexion_2_feature_3 || "Mesure de consommation",
        acf.connexion_2_feature_4 || "Simulation de présence",
      ].filter((f: string) => f !== ""),
      smallImage: acf.connexion_2_image,
      largeImage: acf.connexion_22_image,
      imagePlaceholder: "Image prise intelligente",
      adoptText: acf.connexion_2_adopt_text || "Adopter en option",
    },
    {
      title: acf.connexion_3_titre || "Prise avec CPL ou USB",
      description: acf.connexion_3_description || "Alimentation intelligente",
      detailTitle: acf.connexion_3_detail_titre || "Prise CPL/USB intelligente",
      detailDescription: acf.connexion_3_detail_description || "Prise multifonction avec technologie CPL (Courants Porteurs en Ligne) et ports USB intégrés.",
      detailFeatures: [
        acf.connexion_3_feature_1 || "Technologie CPL intégrée",
        acf.connexion_3_feature_2 || "Ports USB de charge rapide",
        acf.connexion_3_feature_3 || "Extension réseau via électricité",
        acf.connexion_3_feature_4 || "Installation plug & play",
      ].filter((f: string) => f !== ""),
      smallImage: acf.connexion_3_image,
      largeImage: acf.connexion_33_image,
      imagePlaceholder: "Image prise CPL/USB",
      adoptText: acf.connexion_3_adopt_text || "Adopter en option",
    },
    {
      title: acf.connexion_4_titre || "Interrupteur intelligent",
      description: acf.connexion_4_description || "Contrôle éclairage",
      detailTitle: acf.connexion_4_detail_titre || "Interrupteur intelligent connecté",
      detailDescription: acf.connexion_4_detail_description || "Interrupteur connecté WiFi pour contrôler votre éclairage à distance.",
      detailFeatures: [
        acf.connexion_4_feature_1 || "Contrôle à distance éclairage",
        acf.connexion_4_feature_2 || "Variateur intégré",
        acf.connexion_4_feature_3 || "Programmation horaire",
        acf.connexion_4_feature_4 || "Scénarios de sécurité",
      ].filter((f: string) => f !== ""),
      smallImage: acf.connexion_4_image,
      largeImage: acf.connexion_44_image,
      imagePlaceholder: "Image interrupteur intelligent",
      adoptText: acf.connexion_4_adopt_text || "Adopter en option",
    },
    {
      title: acf.connexion_5_titre || "Détecteur de fuites d'eau",
      description: acf.connexion_5_description || "Protection dégâts",
      detailTitle: acf.connexion_5_detail_titre || "Détecteur de fuites d'eau",
      detailDescription: acf.connexion_5_detail_description || "Capteur intelligent de détection d'humidité et de fuites d'eau.",
      detailFeatures: [
        acf.connexion_5_feature_1 || "Détection immédiate fuites",
        acf.connexion_5_feature_2 || "Alerte smartphone temps réel",
        acf.connexion_5_feature_3 || "Coupure automatique eau",
        acf.connexion_5_feature_4 || "Installation sans fil",
      ].filter((f: string) => f !== ""),
      smallImage: acf.connexion_5_image,
      largeImage: acf.connexion_55_image,
      imagePlaceholder: "Image détecteur fuites d'eau",
      adoptText: acf.connexion_5_adopt_text || "Adopter en option",
    },
    {
      title: acf.connexion_6_titre || "Sonde froide thermostat",
      description: acf.connexion_6_description || "Contrôle température",
      detailTitle: acf.connexion_6_detail_titre || "Thermostat intelligent connecté",
      detailDescription: acf.connexion_6_detail_description || "Thermostat connecté avec sonde de température pour un contrôle précis du chauffage.",
      detailFeatures: [
        acf.connexion_6_feature_1 || "Contrôle température précis",
        acf.connexion_6_feature_2 || "Programmation intelligente",
        acf.connexion_6_feature_3 || "Détection de présence",
        acf.connexion_6_feature_4 || "Économies d'énergie optimisées",
      ].filter((f: string) => f !== ""),
      smallImage: acf.connexion_6_image,
      largeImage: acf.connexion_66_image,
      imagePlaceholder: "Image thermostat intelligent",
      adoptText: acf.connexion_6_adopt_text || "Adopter en option",
    },
  ]
}
