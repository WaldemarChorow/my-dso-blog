export const tags = {
  yaml: {label: 'Yaml', icon: 'yaml.svg'},
  shell: {label: 'Shell scripting', icon: 'shell.svg'},
  security: {label: 'IT Security', icon: 'it-security.svg'},
  container: {label: 'Container', icon: 'container.svg'},
  python: {label: 'Python', icon: 'python.svg'},
  html: {label: 'HTML', icon: 'html.svg'},
  staticSite: {label: 'Static site generator', icon: 'static-site.svg'},
};

export type Project = {
  name: string;
  /** Dateiname in static/img/projects/ */
  image: string;
  tags: (keyof typeof tags)[];
  description: string;
  documentation: string;
  github: string;
};

const babyTools: Project = {
  name: 'Baby Tools',
  image: 'baby-tools.svg',
  tags: ['python', 'html', 'container'],
  description:
    'A web shop for baby products built with Python. I containerized the application with Docker so that it can be started the same way on every machine.',
  documentation: '/docs/projects/baby-tools',
  github: 'https://github.com/WaldemarChorow/baby-tools-world-project',
};

const truckSigns: Project = {
  name: 'Truck Signs API',
  image: 'truck-signs.svg',
  tags: ['python', 'container', 'shell'],
  description:
    'A backend API for an online shop for truck signs. I packaged the service and its database in containers and documented how to run it on a server.',
  documentation: '/docs/projects/truck-signs',
  github: 'https://github.com/WaldemarChorow/truck-signs-api',
};

const juiceShop: Project = {
  name: 'Juice Shop Meister',
  image: 'juice-shop.svg',
  tags: ['security', 'container', 'shell'],
  description:
    'Solving OWASP Juice Shop challenges to understand common web vulnerabilities. Each solution is written up with the steps and how to prevent the issue.',
  documentation: '/docs/projects/Juice-Shop-Master',
  github: 'https://github.com/WaldemarChorow/my-dso-blog/tree/main/docs/projects/Juice-Shop-Master',
};

const minecraft: Project = {
  name: 'Minecraft',
  image: 'minecraft.svg',
  tags: ['yaml', 'shell', 'security', 'container'],
  description:
    'My own Minecraft server running in a container. The setup is described as code, the world data is kept in a volume and the server can be updated easily.',
  documentation: '/docs/projects/minecraft-server',
  github: 'https://github.com/WaldemarChorow/mc-server-proejct',
};

const conduit: Project = {
  name: 'Conduit (Container)',
  image: 'conduit.svg',
  tags: ['yaml', 'shell', 'security', 'container'],
  description:
    'A blogging platform with separate frontend and backend. I containerized both parts and connected them with Docker Compose.',
  documentation: '/docs/projects/conduit',
  github: 'https://github.com/WaldemarChorow/conduit-container-projekt',
};

const wordpress: Project = {
  name: 'WordPress hosten',
  image: 'wordpress.svg',
  tags: ['yaml', 'shell', 'security', 'container'],
  description:
    'Hosting WordPress with a database in containers. Configuration and secrets are kept outside of the images and the data survives restarts.',
  documentation: '/docs/projects/wordpress',
  github: 'https://github.com/WaldemarChorow/wordpress-project',
};

/** Reihenfolge wie im Desktop-Design */
export const desktopProjects = [babyTools, truckSigns, juiceShop, minecraft, wordpress];

/** Auswahl wie im Mobile-Design */
export const mobileProjects = [minecraft, conduit, wordpress];
