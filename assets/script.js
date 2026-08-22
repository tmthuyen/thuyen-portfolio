export const data = {
  info: {
    name: 'Trần Minh Thuyên',
    email: 'tranthuyen2222@gmail.com',
    position: 'Full Stack Developer',
    avatar: '#',
    about:
      `
      I'am a final year student at Ton Duc Thang University, majoring in Software Engineering.` +
      ` I have a strong passion for web development and have gained experience in both front-end and back-end technologies.` +
      ` I am eager to contribute my skills and knowledge to a dynamic team and continue learning in the field of software development.`,
  },
  media: [
    {
      name: 'GitHub',
      icon: 'fa-brands fa-github text-[#333] dark:text-white',
      svg: '/assets/github.svg',
      link: 'https://github.com/tmthuyen',
    },
    {
      name: 'LinkedIn',
      icon: 'fa-brands fa-linkedin text-[#0072b1]',
      svg: '/assets/linkedin.svg',
      link: 'https://www.linkedin.com/in/thuyentm20/',
    },
    {
      name: 'Facebook',
      icon: 'fa-brands fa-facebook text-[#1877F2]',
      svg: '/assets/facebook.svg',
      link: 'https://www.facebook.com/thuyentm20/',
    },
  ],
  educations: [
    {
      school: 'Ton Duc Thang University',
      degree: 'Bachelor of Software Engineering',
      startDate: '9/2023',
      endDate: '2027 (expected)',
    },
  ],
  skills: {
    languages: [
      { name: 'JavaScript', icon: 'devicon-javascript-plain' },
      { name: 'TypeScript', icon: 'devicon-typescript-plain' },
      { name: 'Java', icon: 'devicon-java-plain' },
      { name: 'Python', icon: 'devicon-python-plain' },
      { name: 'SQL', icon: 'devicon-azuresqldatabase-plain' },
    ],
    backend: [
      {
        name: 'NodeJS (Express)',
        icon: 'devicon-nodejs-plain',
      },
      { name: 'Spring Boot', icon: 'devicon-spring-original' },
      { name: 'FastAPI', icon: 'devicon-fastapi-plain' },
    ],
    frontend: [
      { name: 'HTML', icon: 'devicon-html5-plain' },
      { name: 'CSS', icon: 'devicon-css3-plain' },
      { name: 'TailwindCSS', icon: 'devicon-tailwindcss-original' },
      { name: 'ReactJS', icon: 'devicon-react-original' },
    ],
    databases: [
      { name: 'MongoDB', icon: 'devicon-mongodb-plain' },
      { name: 'MySQL', icon: 'devicon-mysql-original' },
      { name: 'PostgreSQL', icon: 'devicon-postgresql-plain' },
    ],
    others: [
      { name: 'Git', icon: 'devicon-git-plain' },
      { name: 'Docker', icon: 'devicon-docker-plain' },
      { name: 'Redis', icon: 'devicon-redis-plain' },
      { name: 'RabbitMQ', icon: 'devicon-rabbitmq-original' },
      { name: 'Kafka', icon: 'devicon-apachekafka-original' },
    ],
  },
  projects: [
    {
      name: 'Portfolio Website',
      description:
        'A personal portfolio website to showcase my projects and skills.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'TailwindCSS'],
      link: '',
      linkGithub: 'https://github.com/tmthuyen/thuyen-portfolio',
      startDate: '2026',
      endDate: '2026',
    },
    {
      name: 'E-commerce Website',
      description:
        'An online store for selling products with variants, managing a shopping cart, payment integration and real-time features (ratings, comments,...).',
      technologies: [
        'NodeJS (Express)',
        'ReactJS',
        'MongoDB',
        'Websocket',
        'JWT',
        'Docker',
        'Cloudinary',
        'VNPAY',
      ],
      link: '',
      linkGithub: 'https://github.com/tmthuyen/e-commerce-shop_nodejs',
      startDate: '10/2025',
      endDate: '12/2025',
    },
    {
      name: 'Bus Ticket Booking System',
      description:
        'A microservices-based web application for booking bus tickets with real-time availability updates and payment processing.',
      technologies: ['Python (FastAPI)', 'ReactJS', 'MySQL', 'Docker', 'Momo'],
      link: '',
      linkGithub:
        'https://github.com/tmthuyen/bus-ticket-booking_microservices',
      startDate: '10/2025',
      endDate: '12/2025',
    },
  ],
};

export const navigation = [
  { name: 'About', link: '#about' },
  { name: 'Skills', link: '#skills' },
  { name: 'Projects', link: '#projects' },
  { name: 'Education', link: '#education' },
  { name: 'Contact', link: '#contact' },
];
