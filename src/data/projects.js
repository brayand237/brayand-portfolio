import { image } from "framer-motion/client";

const projects = [
  {
    id: 1,
    slug: "intek-network",
    title: "Conception, réalisation et configuration d'un réseau d'entreprise",
    category: "Projet académique",
    image: "/images/projects/intek/intek-network.jpg",
    description:
      "Conception et implémentation d'une infrastructure réseau d'entreprise intégrant la segmentation VLAN, le routage inter-VLAN, les ACL, le DHCP, le DNS, la QoS et un VPN sécurisé.",
    status: "terminé", // ✅ AJOUTÉ - Ce projet est terminé
    technologies: [
      "Cisco Packet Tracer",
      "VLAN",
      "Inter-VLAN Routing",
      "ACL",
      "DHCP",
      "DNS",
      "QoS",
      "VPN"
    ],
    documentation: "/documents/cahier de charge_conception&implémentation_réseau.pdf",
    labs: "/labs/archi reseau renove.pkt",
    sections: [
     
      {
        title: "Présentation",
        content: "Présentation générale du projet, de ses objectifs, du contexte et des contraintes.",
        galleries: [
          {
            title: "Présentation",
            items: [
              {
                type: "image",
                title: "Vue générale",
                description: "Présentation générale du projet.",
                image: "/images/projects/intek/intek-network.jpg"
              }
            ]
          }
        ]
      },
      {
        title: "tables d'adressages du réseau",
        content: "adresses ip reseau, masques, passerelles, et toutes les configuration ip du réseau",
        galleries: [
          {
            title: "TABLES D'ADRESSAGES",
            items: [
              {
                type: "image",
                title: "Adresse réseau siège",
                description: "adressage des hotes par site",
                image: "/images/projects/intek/adresseip/@ip-siege.png"
              },
              {
                type: "image",
                title: "Autres sites",
                description: "table d'adressage des autres sites",
                image: "/images/projects/intek/adresseip/@ip-autres.png"
              },
              {
                type: "image",
                title: "adressage du DATACENTER",
                description: "table d'adressage du DataCENTER",
                image: "/images/projects/intek/adresseip/@ip-datacenter.png"
              },
              {
                type: "image",
                title: "adressage de la DMZ",
                description: "table d'adressage de la DMZ",
                image: "/images/projects/intek/adresseip/@ip-dmz.png"
              }
            ]
          },
          {
            title: "Vérification",
            items: [
              {
                type: "image",
                title: "Show VLAN",
                description: "Vérification des VLAN.",
                image: "/images/projects/intek/vlan/show-vlan.png"
              }
            ]
          }
        ]
      },
      {
        title: "Configuration des VLAN",
        content: "Création des VLAN et segmentation logique du réseau.",
        galleries: [
          {
            title: "Configuration",
            items: [
              {
                type: "image",
                title: "Configuration Switch",
                description: "Création des VLAN.",
                image: "/images/projects/intek/vlan/creation-vlan.png"
              }
            ]
          },
          {
            title: "Vérification",
            items: [
              {
                type: "image",
                title: "Show VLAN",
                description: "Vérification des VLAN.",
                image: "/images/projects/intek/vlan/show-vlan.png"
              },
              {
                type: "image",
                title: "Trunk",
                description: "Vérification des trunks.",
                image: "/images/projects/intek/vlan/trunk.png"
              }
            ]
          }
        ]
      },
      {
        title: "Routage Inter-VLAN",
        content: "Configuration du routage entre les différents VLAN.",
        galleries: [
          {
            title: "Configuration",
            items: [
              {
                type: "image",
                title: "Configuration Routeur",
                description: "Configuration du Router-on-a-Stick.",
                image: "/images/projects/intek/intervlan/routage-inter-vlan.png"
              }
            ]
          },
          {
            title: "Tests",
            items: [
              {
                type: "image",
                title: "Ping",
                description: "Validation de la communication.",
                image: "/images/projects/intek/intervlan/ping.png"
              }
            ]
          }
        ]
      },
      {
        title: "Configuration des ACL",
        content: "Sécurisation des communications à l'aide des ACL.",
        galleries: [
          {
            title: "Configuration",
            items: [
              {
                type: "image",
                title: "ACL Standard",
                description: "Configuration des ACL : premiere restriction.",
                image: "/images/projects/intek/acl/standard.png"
              },
              {
                type: "image",
                title: "ACL Étendue",
                description: "Configuration des ACL: deuxieme restriction.",
                image: "/images/projects/intek/acl/extended.png"
              },
              {
                type: "image",
                title: "Show ACL",
                description: "Commande show access-lists.",
                image: "/images/projects/intek/acl/show-acl.png"
              }
            ]
          },
          {
            title: "Tests",
            items: [
              {
                type: "image",
                title: "FTP autorisé",
                description: "Communication avec le serveur de fichier autorisée.",
                image: "/images/projects/intek/acl/ftp-ok.png"
              },
              {
                type: "image",
                title: "FTP refusé",
                description: "Communication avec le serveur de fichier bloquée.",
                image: "/images/projects/intek/acl/ftp-denied.png"
              },
              {
                type: "image",
                title: "HTTP autorisé",
                description: "Accès HTTP autorisé.",
                image: "/images/projects/intek/acl/http-ok.png"
              },
              {
                type: "image",
                title: "HTTP refusé",
                description: "Accès HTTP refusé.",
                image: "/images/projects/intek/acl/http-denied.png"
              }
            ]
          }
        ]
      },
      {
        title: "ROUTAGE",
        content: "Routage statique.",
        galleries: [
          {
            title: "configuration du routage statique",
            items: [
              {
                type: "image",
                title: "routage statique",
                description: "synthaxe de configuration du routage statique sur un routeur cisco.",
                image: "/images/projects/intek/routage/config-routes.png"
              },
              {
                type: "image",
                title: "verification des routes",
                description: "interpreter une table de routage.",
                image: "/images/projects/intek/routage/verification-routes.png"
              }
            ]
          }
        ]
      },
      {
        title: "QoS",
        content: "Mise en œuvre de la qualité de service.",
        galleries: [
          {
            title: "configuration du Qos",
            items: [
              {
                type: "image",
                title: "quatity of service ( qos)",
                description: "synthaxe de configuration de la Qos sur un routeur cisco.",
                image: "/images/projects/intek/qos/qos-config.png"
              },
              {
                type: "image",
                title: "verification de la configuration",
                description: "anuaire de configuration Qos",
                image: "/images/projects/intek/qos/verification-qos.png",

              }
            ]
          }
        ]
      }
    ],
  
  },
  {
    id: 2,
  
    slug: "network-design",
  
    title: "Conception d'une infrastructure réseau d'entreprise",
  
    category: "Projet de conception réseau",
  
    image: "/images/projects/conception_drawio.png",
  
    description:
      "Étude et conception d'une architecture réseau d'entreprise à partir d'un cahier des charges. Le projet consiste à analyser les besoins d'une organisation et proposer une infrastructure réseau évolutive, sécurisée et adaptée aux contraintes techniques.",
    status: "terminé",
    technologies: [
      "Draw.io",
      "Architecture réseau",
      "VLAN",
      "Routage",
      "DHCP",
      "OSPF",
      "Sécurité réseau",
      "Documentation technique"
    ],
  
    documentation:
      "/documents/documentation-conception-reseau.pdf",
      labs: "/labs/ARCHITECTURE DRAWIO.pkt",
  
    sections: [
  
      {
        title: "Présentation",
  
        content:
          "Ce projet consiste à concevoir une infrastructure réseau complète répondant aux besoins d'une entreprise du secteur financier en pleine expansion. À partir d'un cahier des charges, l'objectif était de proposer une architecture réseau fiable, évolutive et sécurisée, capable de prendre en charge les différents services de l'entreprise tout en garantissant une communication efficace entre les départements. La conception a été réalisée conformément aux exigences fonctionnelles et techniques définies dans le document de référence.",
  
        galleries: [
  
          {
            title: "Présentation du projet",
  
            items: [
  
              {
                type: "image",
  
                title: "Architecture réseau",
  
                description:
                  "Vue générale de l'infrastructure proposée.",
  
                image:
                  "/images/projects/conception&configuratio_draw.io/network-design.png"
              }
  
            ]
          }
  
        ]
      },
  
  
      {
        title: "Analyse des besoins",
  
        content:
         "L'entreprise concernée est répartie sur quatre niveaux regroupant plusieurs départements tels que la logistique, le service client, le marketing, la comptabilité, les finances, la direction, les ressources humaines, le service informatique et la salle des serveurs. Chaque département dispose de postes de travail, d'imprimantes et, pour le dernier étage, d'une infrastructure serveur dédiée. Cette organisation nécessite une architecture réseau permettant d'assurer la segmentation des services, la disponibilité des ressources et l'évolutivité de l'infrastructure.",
  
        galleries: []
      },
  
  
      {
        title: "Architecture proposée",
  
        content:
          "L'architecture réseau a été conçue selon un modèle hiérarchique afin de garantir une organisation claire, une meilleure évolutivité et une administration simplifiée. Chaque étage du bâtiment est connecté à un routeur dédié assurant la communication avec les équipements du niveau concerné. Les différents départements sont isolés dans des réseaux logiques distincts afin de renforcer la sécurité et de faciliter la gestion du trafic. La salle des serveurs regroupe les principaux services réseau de l'entreprise, notamment le serveur DHCP, le serveur HTTP et le serveur de messagerie, accessibles par l'ensemble des utilisateurs autorisés. Une double connexion vers deux fournisseurs d'accès Internet a également été prévue afin d'assurer la continuité des services en cas de défaillance d'une liaison. Cette conception répond aux exigences de disponibilité, de sécurité et d'évolutivité définies dans le cahier des charges.",
  
        galleries: [
  
          {
            title: "Schéma réseau",
  
            items: [
  
              {
                type: "image",
  
                title: "Topologie réseau",
  
                description:
                  "Schéma réalisé avec Draw.io présentant l'organisation générale du réseau.",
  
                image:
                  "/images/projects/conception&configuratio_draw.io/network-design.png"
              }
  
            ]
          }
  
        ]
      },
  
  
      {
        title: "Choix de conception",
  
        content:
          "Les choix techniques ont été définis afin de garantir une infrastructure fiable et évolutive. La segmentation logique des services, l'organisation des équipements et la mise en place de services réseau permettent d'améliorer la gestion et la sécurité de l'environnement.",
  
        galleries: []
      },
  
  
      {
        title: "Documentation technique",
  
        content:
          "Une documentation complète présente l'étude réalisée, les besoins identifiés, l'architecture proposée ainsi que les différents choix techniques effectués.",
  
        galleries: []
      },
  
  
      {
        title: "Conclusion",
  
        content:
          "Ce projet m'a permis de développer mes compétences en analyse d'infrastructure, conception réseau et rédaction de documentation technique.",
  
        galleries: []
      }
  
    ]
  },
  
     {
    id: 3,

    slug: "vpn-site-to-site-nagios",

    title: "Mise en place d'un réseau sécurisé intersites avec VPN site-to-site et supervision Nagios",

    category: "Laboratoire GNS3",

    image: "/images/projects/gns3-vpn/architecture.PNG",

    description:
      "Conception et mise en œuvre d'une infrastructure réseau interconnectant plusieurs sites à l'aide d'un VPN site-to-site. Le laboratoire comprend la configuration des équipements Cisco, la sécurisation des communications entre les réseaux distants et la mise en place d'une solution de supervision avec Nagios.",

    status: "en cour",

    technologies: [
      "GNS3",
      "Cisco IOS",
      "IPv4",
      "Routage",
      "VPN Site-to-Site",
      "IPsec",
      "Ubuntu Server",
      "Windows Server 2012",
      "Nagios",
      "DHCP"
    ],

    documentation: "",

    sections: [

      {
        title: "Présentation du projet",

        content:
          "Ce laboratoire consiste à concevoir et déployer une infrastructure réseau composée de plusieurs sites interconnectés. L'objectif est de permettre la communication entre les réseaux distants tout en sécurisant les échanges à travers un VPN site-to-site. Le projet intègre également une solution de supervision réseau basée sur Nagios afin de surveiller les équipements et les services de l'infrastructure.",

        galleries: [

          {
            title: "Architecture générale",

            items: [

              {
                type: "image",

                title: "Topologie réseau GNS3",

                description:
                  "Vue générale de l'infrastructure présentant les trois routeurs, les réseaux locaux, les liaisons interrouteurs et le tunnel VPN.",

                image:
                  "/images/projects/gns3-vpn/architectures.PNG"
              }

            ]

          }

        ]

      },

      {
        title: "Architecture réseau",

        content:
          "L'infrastructure repose sur trois routeurs Cisco assurant l'interconnexion des différents réseaux locaux. Chaque site dispose de son propre plan d'adressage IPv4. Les routeurs sont reliés par des liaisons point à point permettant d'assurer la communication entre les différents segments de l'infrastructure.",

        galleries: []

      },

      {
        title: "Configuration du routage",

        content:
          "Configuration des interfaces des routeurs et mise en place du routage nécessaire pour assurer la communication entre les différents réseaux et permettre l'établissement du tunnel VPN.",

        galleries: []

      },

      {
        title: "Configuration du VPN site-to-site",

        content:
          "Mise en place d'un tunnel VPN IPsec entre les sites distants afin de sécuriser les communications échangées à travers l'infrastructure réseau.",

        galleries: []

      },

      {
        title: "Supervision avec Nagios",

        content:
          "Installation et configuration de Nagios sous Ubuntu pour assurer la supervision de l'infrastructure réseau. Cette partie porte sur la surveillance des équipements, la vérification de leur disponibilité et le suivi de l'état des services.",

        galleries: []

      },

      {
        title: "Tests et validation",

        content:
          "Réalisation de tests de connectivité entre les différents réseaux, vérification du fonctionnement du tunnel VPN et validation de la supervision des équipements avec Nagios.",

        galleries: []

      }

    ]

  }
  ]

export default projects;