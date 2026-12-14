import type { Language, PageKey } from '../utils/routes';

export type StandardKey = Extract<PageKey, 'loi25' | 'soc2' | 'iso27001' | 'tgv'>;

export interface StandardPillarContent {
  shortName: string;
  badge: string;
  h1: string;
  directAnswer: string;
  keyFacts: Array<{ label: string; value: string }>;
  requirementsTitle: string;
  requirements: Array<{ title: string; description: string }>;
  howTitle: string;
  howSteps: Array<{ title: string; description: string }>;
  faqs: Array<{ question: string; answer: string }>;
  serviceType: string;
}

export const STANDARD_KEYS: StandardKey[] = ['loi25', 'soc2', 'iso27001', 'tgv'];

export const standardsContent: Record<StandardKey, Record<Language, StandardPillarContent>> = {
  loi25: {
    fr: {
      shortName: 'Loi 25',
      badge: 'Conformité Québec — Protection des données',
      h1: 'Conformité Loi 25 au Québec : guide et automatisation pour entreprises',
      directAnswer:
        'La Loi 25 (Loi modernisant des dispositions législatives en matière de protection des renseignements personnels) impose à toute entreprise privée opérant au Québec de désigner un Responsable de la protection des renseignements personnels (RPRP), de tenir un registre des incidents, de réaliser des EFVP avant tout transfert hors Québec et de recueillir un consentement exprès.',
      keyFacts: [
        { label: 'Autorité', value: "Commission d'accès à l'information du Québec (CAI)" },
        { label: 'Entreprises visées', value: 'Toute entreprise privée collectant des données au Québec' },
        { label: 'Délai typique', value: '4 à 12 semaines selon la maturité' },
        { label: 'Enjeu clé', value: 'Obligation légale, confiance clients et prévention des sanctions' },
      ],
      requirementsTitle: 'Les obligations clés de la Loi 25 à couvrir',
      requirements: [
        {
          title: 'Gouvernance et RPRP',
          description:
            'Désignation officielle du Responsable de la protection des renseignements personnels, publication de ses coordonnées et mise en place de politiques internes documentées.',
        },
        {
          title: 'Registre des incidents de confidentialité',
          description:
            'Journalisation structurée de tout accès ou divulgation non autorisés et procédure de notification diligente à la CAI et aux personnes concernées en cas de risque de préjudice sérieux.',
        },
        {
          title: 'Évaluations des facteurs relatifs à la vie privée (EFVP)',
          description:
            'Analyse documentée obligatoire avant tout projet technologique impliquant des renseignements personnels ou tout transfert de données à l’extérieur du Québec (article 17).',
        },
        {
          title: 'Consentement granulaire et droits des personnes',
          description:
            'Paramètres de confidentialité au niveau le plus élevé par défaut, consentement opt-in explicite pour les témoins non essentiels, droit d’accès, de rectification et de portabilité.',
        },
      ],
      howTitle: 'Comment Conformio structure votre mise en conformité Loi 25',
      howSteps: [
        {
          title: 'Cartographie des données et écarts',
          description:
            'Inventaire rapide de vos outils, sous-traitants et flux de renseignements personnels pour isoler les priorités réglementaires.',
        },
        {
          title: 'Modèles et politiques prêts pour le Québec',
          description:
            'Politique de confidentialité, registre des incidents et grilles EFVP adaptés aux attentes de la CAI.',
        },
        {
          title: 'Suivi continu et preuves centralisées',
          description:
            'Tâches assignées à votre équipe, rappels périodiques et dossier probant toujours prêt en cas de vérification.',
        },
      ],
      faqs: [
        {
          question: 'La Loi 25 s’applique-t-elle aux startups et PME de moins de 50 employés ?',
          answer:
            'Oui. Toutes les entreprises privées qui recueillent, détiennent ou utilisent des renseignements personnels au Québec sont assujetties à la Loi 25, quelle que soit leur taille.',
        },
        {
          question: 'Quand faut-il réaliser une EFVP (Évaluation des facteurs relatifs à la vie privée) ?',
          answer:
            'Une EFVP est obligatoire avant tout projet d’acquisition, de développement ou de refonte d’un système d’information traitant des renseignements personnels, ainsi qu’avant toute communication de données hors Québec.',
        },
        {
          question: 'Peut-on combiner Loi 25 avec SOC 2 ou ISO 27001 sur Conformio ?',
          answer:
            'Oui. Conformio réutilise vos contrôles de sécurité transversaux (gestion des accès, chiffrement, réponse aux incidents) pour éviter de dupliquer les preuves entre la Loi 25, SOC 2, ISO 27001 et la TGV.',
        },
      ],
      serviceType: 'Logiciel et accompagnement de conformité Loi 25 Québec',
    },
    en: {
      shortName: 'Bill 25',
      badge: 'Quebec Privacy Compliance',
      h1: 'Quebec Law 25 (Bill 25) Compliance Platform for Startups & SMBs',
      directAnswer:
        'Quebec Law 25 (formerly Bill 25) requires every private organization handling personal information in Quebec to appoint a Privacy Officer, maintain a confidentiality incident register, conduct Privacy Impact Assessments (PIAs) before cross-border transfers, and enforce opt-in consent by default.',
      keyFacts: [
        { label: 'Regulator', value: "Commission d'accès à l'information du Québec (CAI)" },
        { label: 'Who it applies to', value: 'Every private business collecting personal data in Quebec' },
        { label: 'Typical timeline', value: '4 to 12 weeks depending on maturity' },
        { label: 'Primary outcome', value: 'Legal compliance, customer trust, and risk mitigation' },
      ],
      requirementsTitle: 'Core Quebec Law 25 Obligations',
      requirements: [
        {
          title: 'Privacy Governance & Privacy Officer',
          description:
            'Formal designation of the Privacy Officer, public publication of contact details, and documented internal data governance policies.',
        },
        {
          title: 'Confidentiality Incident Register',
          description:
            'Structured logging of any unauthorized access or disclosure, plus prompt notification workflows for the CAI and affected individuals when a risk of serious injury arises.',
        },
        {
          title: 'Privacy Impact Assessments (PIAs)',
          description:
            'Mandatory documented assessments before building or adopting systems handling personal data or transferring information outside Quebec (Section 17).',
        },
        {
          title: 'Opt-in Consent & Data Subject Rights',
          description:
            'Highest privacy settings by default, express consent for non-essential tracking, and structured workflows for access, rectification, and data portability requests.',
        },
      ],
      howTitle: 'How Conformio Simplifies Law 25 Compliance',
      howSteps: [
        {
          title: 'Data Flow & Gap Assessment',
          description:
            'Map your tools, sub-processors, and personal data flows to pinpoint immediate regulatory priorities.',
        },
        {
          title: 'Quebec-Ready Templates & Registers',
          description:
            'Use tailored privacy policies, incident registers, and PIA templates aligned with CAI expectations.',
        },
        {
          title: 'Continuous Tracking & Audit Trail',
          description:
            'Assign tasks across teams, schedule recurring reviews, and keep verifiable evidence centralized.',
        },
      ],
      faqs: [
        {
          question: 'Does Quebec Law 25 apply to early-stage startups and small businesses?',
          answer:
            'Yes. Every private-sector organization collecting, holding, or processing personal information in Quebec is subject to Law 25 regardless of headcount.',
        },
        {
          question: 'When is a Privacy Impact Assessment (PIA) mandatory under Law 25?',
          answer:
            'A PIA is required before acquiring, developing, or overhauling any information system involving personal information, and before transferring personal data outside Quebec.',
        },
        {
          question: 'Can Conformio map Law 25 controls to SOC 2 or ISO 27001?',
          answer:
            'Yes. Conformio maps shared security controls—such as access management, encryption, and incident response—so you collect evidence once and reuse it across Law 25, SOC 2, ISO 27001, and TGV.',
        },
      ],
      serviceType: 'Quebec Law 25 Compliance Management Software',
    },
  },

  soc2: {
    fr: {
      shortName: 'SOC 2',
      badge: 'SaaS B2B & Cloud — Amérique du Nord',
      h1: 'Conformité SOC 2 Type I et Type II au Québec : automatisez votre audit',
      directAnswer:
        'L’attestation SOC 2, encadrée par les Trust Services Criteria de l’AICPA, démontre à vos clients grands comptes et investisseurs que votre plateforme SaaS protège rigoureusement la sécurité, la disponibilité et la confidentialité des données. Type I valide vos contrôles à une date donnée ; Type II vérifie leur efficacité sur 3 à 12 mois.',
      keyFacts: [
        { label: 'Référentiel', value: 'AICPA Trust Services Criteria (Security, Availability, Confidentiality...)' },
        { label: 'Entreprises visées', value: 'Startups SaaS B2B, éditeurs logiciels et fournisseurs cloud' },
        { label: 'Délai typique', value: '3 à 6 mois (préparation + fenêtre d’observation)' },
        { label: 'Enjeu clé', value: 'Débloquer les ventes grands comptes et accélérer les due diligences' },
      ],
      requirementsTitle: 'Les piliers d’une préparation SOC 2 réussie',
      requirements: [
        {
          title: 'Critères de sécurité (Common Criteria)',
          description:
            'Contrôle d’accès logique (MFA, moindre privilège), gestion des changements, journalisation, chiffrement et réponse aux incidents.',
        },
        {
          title: 'Politiques de sécurité et gestion des fournisseurs',
          description:
            'Documentation approuvée par la direction, revue annuelle des risques, évaluation des sous-traitants critiques et formation des employés.',
        },
        {
          title: 'Collecte continue des preuves (Type II)',
          description:
            'Preuves horodatées démontrant l’application constante de vos contrôles (revues d’accès, correctifs, sauvegardes, onboarding/offboarding) durant toute la période d’audit.',
        },
        {
          title: 'Coordination fluide avec l’auditeur CPA',
          description:
            'Dossier structuré par critère AICPA réduisant les allers-retours durant l’examen indépendant.',
        },
      ],
      howTitle: 'Comment Conformio accélère votre parcours SOC 2',
      howSteps: [
        {
          title: 'Analyse d’écarts SOC 2 immédiate',
          description:
            'Évaluez votre posture actuelle face aux critères AICPA et obtenez une feuille de route priorisée.',
        },
        {
          title: 'Automatisation des preuves techniques',
          description:
            'Connectez vos outils cloud, gestionnaires d’identité et dépôts de code pour suivre vos contrôles sans extraction manuelle.',
        },
        {
          title: 'Préparation audit Type I puis Type II',
          description:
            'Surveillez vos alertes de dérive en temps réel afin d’aborder votre auditeur avec un dossier complet.',
        },
      ],
      faqs: [
        {
          question: 'Faut-il commencer par SOC 2 Type I ou passer directement au Type II ?',
          answer:
            'Type I permet de fournir rapidement une première attestation à vos prospects dès que vos contrôles sont en place, avant d’enchaîner sur une période d’observation Type II de 3 à 6 mois.',
        },
        {
          question: 'Qui délivre le rapport d’attestation SOC 2 ?',
          answer:
            'Un cabinet d’auditeurs indépendants accrédité (CPA). Conformio prépare, automatise et centralise l’ensemble des preuves et contrôles exigés par votre auditeur.',
        },
        {
          question: 'Combien de temps dure la préparation à SOC 2 ?',
          answer:
            'Avec des contrôles structurés et des preuves centralisées, la majorité des startups SaaS complètent la préparation initiale en 8 à 12 semaines avant la fenêtre d’audit.',
        },
      ],
      serviceType: 'Plateforme de préparation et automatisation SOC 2',
    },
    en: {
      shortName: 'SOC 2',
      badge: 'B2B SaaS & Cloud — North America',
      h1: 'SOC 2 Type I & Type II Compliance Automation in Quebec',
      directAnswer:
        'SOC 2 attestation, governed by the AICPA Trust Services Criteria, proves to enterprise buyers and investors that your SaaS platform reliably safeguards data security, availability, and confidentiality. Type I evaluates control design at a point in time; Type II verifies operating effectiveness over 3 to 12 months.',
      keyFacts: [
        { label: 'Framework', value: 'AICPA Trust Services Criteria (Security, Availability, Confidentiality...)' },
        { label: 'Who it applies to', value: 'B2B SaaS startups, software vendors, and cloud providers' },
        { label: 'Typical timeline', value: '3 to 6 months (readiness + observation window)' },
        { label: 'Primary outcome', value: 'Close enterprise deals faster and streamline due diligence' },
      ],
      requirementsTitle: 'Key Pillars of SOC 2 Audit Readiness',
      requirements: [
        {
          title: 'Security Common Criteria',
          description:
            'Logical access controls (MFA, least privilege), change management, logging, encryption in transit and at rest, and incident response.',
        },
        {
          title: 'Security Policies & Vendor Risk',
          description:
            'Management-approved policies, annual risk assessments, critical vendor reviews, and documented security awareness training.',
        },
        {
          title: 'Continuous Evidence Collection (Type II)',
          description:
            'Timestamped proof that controls operate consistently—access reviews, patching, backups, onboarding/offboarding—throughout the audit window.',
        },
        {
          title: 'Streamlined CPA Auditor Collaboration',
          description:
            'Evidence organized directly against AICPA criteria to minimize audit friction and back-and-forth requests.',
        },
      ],
      howTitle: 'How Conformio Streamlines Your SOC 2 Journey',
      howSteps: [
        {
          title: 'Instant SOC 2 Gap Analysis',
          description:
            'Benchmark your current security posture against AICPA criteria and generate a prioritized remediation plan.',
        },
        {
          title: 'Automated Evidence Monitoring',
          description:
            'Connect your cloud, identity, and engineering stack to track controls continuously instead of chasing screenshots.',
        },
        {
          title: 'Type I to Type II Readiness',
          description:
            'Receive real-time drift alerts so you stay audit-ready before and during your CPA examination.',
        },
      ],
      faqs: [
        {
          question: 'Should a startup start with SOC 2 Type I or go straight to Type II?',
          answer:
            'SOC 2 Type I is ideal when you need fast assurance for an active enterprise deal, while transitioning immediately into a 3-to-6-month observation period for Type II.',
        },
        {
          question: 'Who issues the official SOC 2 report?',
          answer:
            'An independent licensed CPA firm issues the attestation report. Conformio automates control tracking, policy management, and evidence collection so your audit runs smoothly.',
        },
        {
          question: 'How long does SOC 2 preparation usually take?',
          answer:
            'With centralized workflows and automated evidence tracking, most SaaS teams reach readiness in 8 to 12 weeks prior to their audit observation period.',
        },
      ],
      serviceType: 'SOC 2 Compliance Automation Software',
    },
  },

  iso27001: {
    fr: {
      shortName: 'ISO 27001',
      badge: 'Norme internationale — SMSI',
      h1: 'Certification ISO 27001 au Québec : bâtissez votre SMSI avec Conformio',
      directAnswer:
        'La norme ISO/IEC 27001:2022 est le référentiel international de référence pour établir, exploiter et améliorer un Système de Management de la Sécurité de l’Information (SMSI). Elle combine gestion formelle des risques, Déclaration d’applicabilité (SoA) et 93 mesures de sécurité de l’Annexe A.',
      keyFacts: [
        { label: 'Référentiel', value: 'ISO/IEC 27001:2022 (Clauses 4–10 + 93 contrôles Annexe A)' },
        { label: 'Entreprises visées', value: 'PME technologiques et organisations visant l’international' },
        { label: 'Délai typique', value: '4 à 9 mois jusqu’à l’audit de certification' },
        { label: 'Enjeu clé', value: 'Reconnaissance mondiale et gouvernance sécurité pérenne' },
      ],
      requirementsTitle: 'Les composantes essentielles d’un SMSI ISO 27001',
      requirements: [
        {
          title: 'Périmètre et gouvernance du SMSI (Clauses 4 à 10)',
          description:
            'Définition du contexte organisationnel, leadership, objectifs sécurité mesurables, gestion documentaire et revue de direction.',
        },
        {
          title: 'Appréciation et traitement des risques',
          description:
            'Méthodologie répétable d’identification des risques, registre des risques maintenu à jour et plan de traitement validé.',
        },
        {
          title: 'Déclaration d’applicabilité (SoA) & Annexe A',
          description:
            'Justification structurée des 93 mesures organisationnelles, humaines, physiques et technologiques d’ISO 27001:2022.',
        },
        {
          title: 'Audit interne et amélioration continue',
          description:
            'Vérification indépendante avant l’audit de certification (Étape 1 & Étape 2) et suivi des actions correctives.',
        },
      ],
      howTitle: 'Comment Conformio vous prépare à ISO 27001',
      howSteps: [
        {
          title: 'Diagnostic initial ISO 27001:2022',
          description:
            'Cartographiez instantanément vos écarts sur les clauses obligatoires et les 93 contrôles de l’Annexe A.',
        },
        {
          title: 'Registre des risques et SoA centralisés',
          description:
            'Générez et maintenez votre Déclaration d’applicabilité, vos politiques et vos preuves dans un référentiel unique.',
        },
        {
          title: 'Prêt pour les audits Étape 1, Étape 2 et surveillance',
          description:
            'Suivez vos non-conformités, revues annuelles et contrôles continus pour conserver votre certification sans surcharge.',
        },
      ],
      faqs: [
        {
          question: 'Quelle est la différence entre ISO 27001 et SOC 2 ?',
          answer:
            'ISO 27001 délivre une certification internationale formelle d’un système de management (SMSI) reconnue mondialement (Europe, Canada, international), tandis que SOC 2 est une attestation nord-américaine particulièrement demandée par les grands comptes américains et canadiens.',
        },
        {
          question: 'ISO 27001:2022 comporte-t-elle encore 114 contrôles ?',
          answer:
            'Non : la révision ISO/IEC 27001:2022 a consolidé les contrôles de l’Annexe A en 93 mesures regroupées en 4 thèmes (organisationnels, personnes, physiques et technologiques).',
        },
        {
          question: 'Combien de temps reste valide une certification ISO 27001 ?',
          answer:
            'Le certificat est valide 3 ans, avec des audits annuels de surveillance pour vérifier le maintien et l’amélioration continue du SMSI.',
        },
      ],
      serviceType: 'Logiciel de gestion SMSI et certification ISO 27001',
    },
    en: {
      shortName: 'ISO 27001',
      badge: 'International Standard — ISMS',
      h1: 'ISO 27001 Certification & ISMS Management in Quebec',
      directAnswer:
        'ISO/IEC 27001:2022 is the leading international standard for establishing, operating, and continuously improving an Information Security Management System (ISMS). It combines structured risk management, a Statement of Applicability (SoA), and 93 Annex A security controls.',
      keyFacts: [
        { label: 'Framework', value: 'ISO/IEC 27001:2022 (Clauses 4–10 + 93 Annex A controls)' },
        { label: 'Who it applies to', value: 'Tech SMBs and organizations scaling internationally' },
        { label: 'Typical timeline', value: '4 to 9 months to certification audit' },
        { label: 'Primary outcome', value: 'Global security recognition and durable ISMS governance' },
      ],
      requirementsTitle: 'Core Building Blocks of an ISO 27001 ISMS',
      requirements: [
        {
          title: 'ISMS Scope & Governance (Clauses 4–10)',
          description:
            'Organizational context, executive leadership, measurable security objectives, controlled documentation, and management reviews.',
        },
        {
          title: 'Risk Assessment & Treatment',
          description:
            'Repeatable risk methodology, living risk register, and executive-approved risk treatment plans.',
        },
        {
          title: 'Statement of Applicability (SoA) & Annex A',
          description:
            'Documented justification and implementation tracking across all 93 organizational, people, physical, and technological controls of ISO 27001:2022.',
        },
        {
          title: 'Internal Audit & Continual Improvement',
          description:
            'Independent internal review ahead of Stage 1 and Stage 2 certification audits, plus structured corrective action tracking.',
        },
      ],
      howTitle: 'How Conformio Prepares Your ISO 27001 Audit',
      howSteps: [
        {
          title: 'ISO 27001:2022 Gap Assessment',
          description:
            'Pinpoint missing clauses and Annex A control gaps with an actionable remediation roadmap.',
        },
        {
          title: 'Centralized Risk Register & SoA',
          description:
            'Maintain your Statement of Applicability, policies, and evidence in one auditable workspace.',
        },
        {
          title: 'Stage 1, Stage 2 & Surveillance Readiness',
          description:
            'Track corrective actions, annual management reviews, and recurring controls without spreadsheet sprawl.',
        },
      ],
      faqs: [
        {
          question: 'How does ISO 27001 differ from SOC 2?',
          answer:
            'ISO 27001 provides a formal, globally recognized certification of your Information Security Management System (ISMS), whereas SOC 2 is an attestation report primarily requested by North American enterprise customers.',
        },
        {
          question: 'How many Annex A controls are in ISO 27001:2022?',
          answer:
            'ISO/IEC 27001:2022 streamlines Annex A into 93 controls grouped across 4 themes: organizational, people, physical, and technological.',
        },
        {
          question: 'How long is an ISO 27001 certificate valid?',
          answer:
            'An ISO 27001 certificate is valid for 3 years, subject to annual surveillance audits confirming ongoing ISMS operation.',
        },
      ],
      serviceType: 'ISO 27001 ISMS Compliance Management Software',
    },
  },

  tgv: {
    fr: {
      shortName: 'TGV Québec',
      badge: 'Secteur public — Gouvernement du Québec',
      h1: 'Conformité TGV Québec (Trousse globale de vérification) : accédez aux marchés publics',
      directAnswer:
        'La TGV (Trousse globale de vérification) est l’outil d’évaluation de sécurité de l’information utilisé par les organismes publics du Québec pour vérifier la maturité cybersécurité et la protection des données de leurs fournisseurs technologiques avant et pendant un contrat gouvernemental.',
      keyFacts: [
        { label: 'Cadre', value: 'Ministère de la Cybersécurité et du Numérique (MCN — Québec)' },
        { label: 'Entreprises visées', value: 'Startups, éditeurs SaaS et fournisseurs TI du secteur public québécois' },
        { label: 'Délai typique', value: '6 à 16 semaines pour bâtir un dossier complet' },
        { label: 'Enjeu clé', value: 'Qualification aux appels d’offres et contrats gouvernementaux' },
      ],
      requirementsTitle: 'Ce que couvre un dossier de vérification TGV',
      requirements: [
        {
          title: 'Gouvernance et sécurité organisationnelle',
          description:
            'Politiques de sécurité de l’information, rôles et responsabilités, gestion des actifs et sensibilisation du personnel.',
        },
        {
          title: 'Sécurité technique et architecture cloud',
          description:
            'Contrôles d’accès forts, segmentation réseau, chiffrement, gestion des vulnérabilités, journalisation et localisation des données.',
        },
        {
          title: 'Protection des renseignements personnels (arrimage Loi 25)',
          description:
            'Alignement direct avec les obligations québécoises de confidentialité, gestion des incidents et encadrement des sous-traitants.',
        },
        {
          title: 'Continuité d’affaires et preuves vérifiables',
          description:
            'Plans de relève, sauvegardes testées et preuves documentées prêtes à être remises lors de la qualification fournisseur.',
        },
      ],
      howTitle: 'Comment Conformio simplifie votre préparation TGV',
      howSteps: [
        {
          title: 'Structuration de votre dossier TGV',
          description:
            'Traduisez les exigences de vérification en contrôles concrets et tâches assignables à vos équipes produit et sécurité.',
        },
        {
          title: 'Réutilisation multi-référentiels',
          description:
            'Réutilisez automatiquement vos preuves Loi 25, SOC 2 ou ISO 27001 pour accélérer la complétion de vos questionnaires publics.',
        },
        {
          title: 'Suivi continu pendant toute la durée du contrat',
          description:
            'Gardez vos preuves à jour pour les renouvellements et vérifications périodiques des organismes publics.',
        },
      ],
      faqs: [
        {
          question: 'Pourquoi la TGV est-elle incontournable pour vendre au secteur public québécois ?',
          answer:
            'Les ministères et organismes publics du Québec doivent valider le niveau de sécurité de leurs fournisseurs technologiques avant de leur confier des systèmes ou des données sensibles. Un dossier TGV prêt à l’avance accélère fortement la qualification.',
        },
        {
          question: 'Une certification SOC 2 ou ISO 27001 aide-t-elle pour la TGV ?',
          answer:
            'Oui. De nombreux contrôles techniques et organisationnels se recoupent. Conformio fait correspondre vos preuves existantes pour éviter de repartir de zéro.',
        },
        {
          question: 'À quel moment une startup devrait-elle préparer sa conformité TGV ?',
          answer:
            'Idéalement avant de répondre à un appel d’offres ou d’entamer un projet pilote gouvernemental, car les délais de soumission laissent rarement le temps de bâtir les politiques et preuves en urgence.',
        },
      ],
      serviceType: 'Préparation et automatisation conformité TGV Québec',
    },
    en: {
      shortName: 'TGV Quebec',
      badge: 'Public Sector — Government of Quebec',
      h1: 'Quebec TGV (Global Verification Toolkit) Compliance for Public-Sector Vendors',
      directAnswer:
        'The TGV (Trousse globale de vérification) is the information security verification framework used by Quebec public bodies to assess the cybersecurity maturity and data protection controls of technology vendors before and during government contracts.',
      keyFacts: [
        { label: 'Framework', value: 'Ministère de la Cybersécurité et du Numérique (MCN — Quebec)' },
        { label: 'Who it applies to', value: 'Startups, SaaS providers, and IT vendors serving Quebec public bodies' },
        { label: 'Typical timeline', value: '6 to 16 weeks to assemble a complete verification package' },
        { label: 'Primary outcome', value: 'Qualify faster for Quebec public tenders and contracts' },
      ],
      requirementsTitle: 'What a Quebec TGV Security Assessment Covers',
      requirements: [
        {
          title: 'Organizational Security Governance',
          description:
            'Documented information security policies, defined roles and responsibilities, asset inventories, and staff awareness programs.',
        },
        {
          title: 'Technical & Cloud Architecture Security',
          description:
            'Strong access controls, network segmentation, encryption, vulnerability management, centralized logging, and data residency transparency.',
        },
        {
          title: 'Privacy Alignment with Quebec Law 25',
          description:
            'Direct alignment with Quebec privacy rules, confidentiality incident handling, and sub-processor oversight.',
        },
        {
          title: 'Business Continuity & Auditable Evidence',
          description:
            'Tested backup and recovery plans plus structured evidence packages ready for vendor security qualification.',
        },
      ],
      howTitle: 'How Conformio Simplifies TGV Readiness',
      howSteps: [
        {
          title: 'Structured TGV Readiness Package',
          description:
            'Break verification requirements into clear technical and organizational tasks assigned across your team.',
        },
        {
          title: 'Cross-Framework Evidence Reuse',
          description:
            'Automatically reuse existing Law 25, SOC 2, or ISO 27001 evidence so you never answer the same security control twice.',
        },
        {
          title: 'Ongoing Contract Readiness',
          description:
            'Keep policies and evidence up to date for periodic reviews and public-sector contract renewals.',
        },
      ],
      faqs: [
        {
          question: 'Why is TGV compliance critical for selling to the Quebec government?',
          answer:
            'Quebec ministries and public bodies must verify vendor cybersecurity posture before entrusting them with systems or sensitive data. Having your TGV evidence ready accelerates procurement approval.',
        },
        {
          question: 'Does having SOC 2 or ISO 27001 help with TGV?',
          answer:
            'Yes. Many technical and organizational controls overlap directly. Conformio maps your existing controls so you reuse evidence across frameworks.',
        },
        {
          question: 'When should a startup begin TGV preparation?',
          answer:
            'Ideally before bidding on a public RFP or launching a government pilot, as tender windows rarely leave enough time to build security documentation from scratch.',
        },
      ],
      serviceType: 'Quebec TGV Compliance Readiness Software',
    },
  },
};
