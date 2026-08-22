import { data } from './data.js';
document.addEventListener('DOMContentLoaded', () => {
  const skillGroups = [
    { key: 'languages', label: 'Languages', icon: 'fa-solid fa-code' },
    { key: 'backend', label: 'Backend', icon: 'fa-solid fa-server' },
    { key: 'frontend', label: 'Frontend', icon: 'fa-solid fa-display' },
    { key: 'databases', label: 'Databases', icon: 'fa-solid fa-database' },
    { key: 'others', label: 'Others', icon: 'fa-solid fa-toolbox' },
  ];

  const skillsGrid = document.getElementById('skills-grid');

  skillGroups.forEach(({ key, label, icon }) => {
    const group = document.createElement('article');
    group.className =
      'skill-group rounded-lg border border-gray-300 bg-white/70 p-5 dark:border-gray-800 dark:bg-gray-900/60 shadow-sm';
    group.innerHTML = `
    <div class="mb-4 flex items-center gap-3 border-b border-gray-200 pb-3 dark:border-gray-800">
      <span class="flex h-9 w-9 items-center justify-center rounded-md bg-primary/15 text-primary">
        <i class="${icon}" aria-hidden="true"></i>
      </span>
      <h2 class="text-xl font-bold text-black dark:text-white">${label}</h2>
    </div>
    
    <!-- SỬA LỖI: Đổi md:flex-start thành md:justify-start: grid grid-cols-3 gap-2 sm:grid-cols-4-->
    <ul class="grid grid-cols-4 gap-2 sm:grid-cols-5 md:flex md:flex-wrap md:justify-start">
      ${data.skills[key]
        .map(
          (skill) => `
        <li class="flex flex-col items-center justify-center gap-2 rounded-md border border-gray-200 bg-white p-2 text-center text-black/80 transition duration-300 ease-in-out transform
          w-full md:w-24 aspect-square
          hover:-translate-y-1 hover:border-primary hover:text-black 
          dark:border-gray-800 dark:bg-black/30 dark:text-white/80 dark:hover:border-primary/80 dark:hover:text-white">
          
          <i class="${skill.icon} colored text-2xl h-8 flex items-center justify-center" aria-hidden="true"></i>
          
          <span class="text-[11px] font-medium leading-tight line-clamp-2 px-1">${skill.name}</span>
        </li>
      `,
        )
        .join('')}
    </ul>
  `;
    skillsGrid.appendChild(group);
  });

  const projectsGrid = document.getElementById('projects-grid');
  data.projects.forEach((project) => {
    const techItems = project.technologies
      .map(
        (technology) => `
        <li class="shrink-0 rounded-full border border-gray-300 px-2.5 py-1 text-xs text-black/70 dark:border-gray-700 dark:text-white/70 whitespace-nowrap">
          ${technology}
        </li>
      `,
      )
      .join('');
    const projectCard = document.createElement('article');
    projectCard.className =
      'cursor-pointer hover:-translate-y-2 md:hover:scale-105 hover:border-primary dark:hover:border-primary/80 hover:shadow-lg transition-transform duration-300 overflow-hidden w-full border border-gray-300 rounded-lg bg-white/70 p-5 dark:border-gray-800 dark:bg-gray-900/60 flex flex-col';
    projectCard.innerHTML = `
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="font-mono text-xs uppercase tracking-wider text-muted">${project.startDate} - ${project.endDate}</p>
          <h2 class="mt-2 text-xl font-bold text-black dark:text-white">${project.name}</h2>
        </div>
        <i class="fa-solid fa-code-branch text-xl text-primary" aria-hidden="true"></i>
      </div>
      <p class="mt-2 mb-4 text-black/70 dark:text-white/70 min-h-[4.5rem] line-clamp-4 md:line-clamp-3 text-justify">${project.description}</p>
    
      <div class="mt-auto mb-4 w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_20px,_black_calc(100%-20px),transparent_100%)]">
        <ul class="flex flex-nowrap gap-2 w-max animate-marquee hover:[animation-play-state:paused]">
          ${techItems}
          ${techItems}
        </ul>
      </div>
      <div class="flex gap-3">
        ${
          project.link !== ''
            ? `
          <a href="${project.link}" class="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-black transition hover:bg-primary/80">
            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Demo
          </a>
        `
            : ''
        }
        <a href="${project.linkGithub}" target="_blank" class="hover:-translate-y-1 hover:border-primary dark:hover:border-primary/80 hover:text-black transition duration-300 ease-in-out inline-flex items-center gap-2 rounded-md border border-gray-300 px-3 py-2 text-sm font-semibold text-black transition hover:border-primary dark:border-gray-700 dark:text-white">
          <i class="fa-brands fa-github" aria-hidden="true"></i> GitHub
        </a>
      </div>
    `;
    projectsGrid.appendChild(projectCard);
  });

  const educationList = document.getElementById('education-list');
  educationList.innerHTML = `
    <div class="relative border-l-2 border-primary/40 pl-6">
      ${data.educations
        .map(
          (education) => `
        <article class="relative rounded-lg border border-gray-300 bg-white/70 p-5 dark:border-gray-800 dark:bg-gray-900/60">
          <span class="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-4 border-slate-100 bg-primary dark:border-black"></span>
          <p class="font-mono text-xs uppercase tracking-wider text-muted">${education.startDate} - ${education.endDate}</p>
          <h2 class="mt-2 text-xl font-bold text-black dark:text-white">${education.school}</h2>
          <p class="mt-2 text-black/70 dark:text-white/70">${education.degree}</p>
        </article>
      `,
        )
        .join('')}
    </div>
  `;

  const contactContent = document.getElementById('contact-content');
  contactContent.innerHTML = `
    <div class="grid gap-4 md:grid-cols-2">
      <div class="rounded-lg border border-gray-300 bg-white/70 py-8 px-4 dark:border-gray-800 dark:bg-gray-900/60">
        <p class="text-lg text-black/70 dark:text-white/70">Interested in working together or discussing a project? Send me a message.</p>
        <a href="mailto:${data.info.email}" class="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-semibold text-black transition hover:bg-primary/80">
          <i class="fa-solid fa-envelope" aria-hidden="true"></i> ${data.info.email}
        </a>
      </div>
      <div class="rounded-lg border border-gray-300 bg-white/70 py-8 px-4 dark:border-gray-800 dark:bg-gray-900/60">
        <div class="flex items-center gap-3 text-black dark:text-white">
          <i class="fa-solid fa-location-dot w-5 text-center text-primary" aria-hidden="true"></i>
          <span>Ho Chi Minh City, Vietnam</span>
        </div>
        <div class="mt-5 flex flex-wrap gap-3">
          ${data.media
            .map(
              (media) => `
            <div class="
            flex flex-col items-center justify-center 
            border border-gray-300 dark:border-gray-700 hover:border-primary dark:hover:border-primary 
            rounded-lg cursor-pointer transition hover:scale-105 hover:shadow-md hover:shadow-primary/50">
              <a href="${media.link}" target="_blank" rel="noopener noreferrer" aria-label="${media.name}" 
                  class="flex items-center justify-center 
                  p-1 h-12 w-12
                  transition  dark:text-white"
              >
                <i class="${media.icon} text-3xl" aria-hidden="true"></i>
                </a>
            </div>
          `,
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
});

// <!-- Script Toggle -->
{
  /* <script type="text/javascript"> */
}
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');
  const activeNavClasses = ['font-medium'];

  navLinks.forEach((navLink) => {
    // check active class for each navLink
    if (navLink.classList.contains('active')) {
      navLink.classList.add(...activeNavClasses);
    }

    navLink.addEventListener('click', () => {
      navLinks.forEach((link) => link.classList.remove(...activeNavClasses));
      navLink.classList.add(...activeNavClasses);
      navLink.classList.add('active');
    });
  });

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const iconMoon = document.getElementById('icon-moon');
  const iconSun = document.getElementById('icon-sun');

  // ===========
  // Toggle theme
  const setTheme = (isDark) => {
    console.log('Theme: ', isDark ? 'Dark' : 'Light');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    root.classList.toggle('dark', isDark);
    iconMoon.classList.toggle('hidden', !isDark);
    iconSun.classList.toggle('hidden', isDark);
  };

  // order: localStorage -> system preference -> default light
  const storedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(storedTheme ? storedTheme === 'dark' : prefersDark);

  themeToggle.addEventListener('click', () => {
    const isDark = root.classList.contains('dark');
    setTheme(!isDark);
  });

  // ===========
  // Toggle menu mobile
  // Mobile menu
  const menuToggle = document.getElementById('menu-toggle');
  const mobileCloseMenu = document.getElementById('mobile-close-menu');
  const mobileMenu = document.getElementById('mobileMenu');
  const handleMenuToggle = () => {
    const isMenuOpen = mobileMenu.classList.contains('visible');
    if (isMenuOpen) {
      mobileMenu.classList.remove(
        'visible',
        'opacity-100',
        'translate-x-0',
        'pointer-events-auto',
      );
      mobileMenu.classList.add(
        'invisible',
        'opacity-0',
        'translate-x-full',
        'pointer-events-none',
      );
    } else {
      mobileMenu.classList.remove(
        'invisible',
        'opacity-0',
        'translate-x-full',
        'pointer-events-none',
      );
      mobileMenu.classList.add(
        'visible',
        'opacity-100',
        'translate-x-0',
        'pointer-events-auto',
      );
    }
  };
  menuToggle.addEventListener('click', () => {
    console.log('Open menu');
    handleMenuToggle();
  });
  mobileCloseMenu.addEventListener('click', () => {
    console.log('Close menu');
    handleMenuToggle();
  });
  mobileMenu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => mobileMenu.classList.remove('menu-open'));
  });

  // check click nêu click ra ngoài menu thì đóng menu
  document.addEventListener('click', (event) => {
    if (
      event.target !== mobileMenu &&
      !mobileMenu.contains(event.target) &&
      menuToggle !== event.target &&
      !menuToggle.contains(event.target)
    ) {
      // console.log('Click outside menu');
      if (mobileMenu.classList.contains('visible')) {
        handleMenuToggle();
      }
    }
  });
});
// </script>

// <!-- Reveal Elements Animation -->

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('active'));
}

// scroll
document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  // BIẾN KHÓA: Dùng để chặn Scroll Spy khi đang click cuộn trang
  let isClickScrolling = false;

  // Hàm tiện ích để cập nhật giao diện Active
  function updateActiveNav(targetHref) {
    navLinks.forEach((link) => {
      const parentLi = link.parentElement;
      // Xóa active hiện tại
      parentLi.classList.remove(
        'text-primary/90',
        'border-b-4',
        'border-primary/90',
        'active',
      );
      parentLi.classList.add('text-black', 'dark:text-white');

      // Thêm active cho link khớp
      if (link.getAttribute('href') === targetHref) {
        parentLi.classList.remove('text-black', 'dark:text-white');
        parentLi.classList.add(
          'text-primary/90',
          'border-b-4',
          'border-primary/90',
          'active',
        );
      }
    });
  }

  // ==========================================
  // 1. CLICK VÀO LINK KHÔNG ĐỔI URL VÀ CUỘN MƯỢT
  // ==========================================
  navLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      // BẬT KHÓA: Đang cuộn do click
      isClickScrolling = true;

      const targetHref = this.getAttribute('href');
      const targetId = targetHref.substring(1);
      const targetSection = document.getElementById(targetId);

      // Cập nhật class active NGAY LẬP TỨC cho link vừa click
      updateActiveNav(targetHref);

      if (targetSection) {
        // Trừ hao khoảng 80px để nội dung không bị Navbar che mất
        const navbarHeight = 80;
        const targetPosition = targetSection.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });

        // TẮT KHÓA: Mở lại Scroll Spy sau 800ms (chờ cuộn xong)
        setTimeout(() => {
          isClickScrolling = false;
        }, 800); // Bạn có thể tăng lên 1000 nếu trang quá dài và cuộn chậm
      }
    });
  });

  // ==========================================
  // 2. SCROLL SPY - ĐỔI MÀU THẺ <li> KHI CUỘN CHUỘT
  // ==========================================
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -80% 0px',
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    // NẾU ĐANG CUỘN BẰNG CLICK THÌ BỎ QUA KHÔNG LÀM GÌ CẢ
    if (isClickScrolling) return;

    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currentSectionId = entry.target.getAttribute('id');
        updateActiveNav(`#${currentSectionId}`);
      }
    });
  }, observerOptions);

  sections.forEach((section) => {
    observer.observe(section);
  });

  const progressBar = document.getElementById('scroll-progress');

  // Hàm tiện ích để cập nhật giao diện Active và Thanh tiến trình
  function updateActiveNav(targetHref) {
    let activeIndex = 0; // Biến lưu vị trí section hiện tại

    navLinks.forEach((link, index) => {
      const parentLi = link.parentElement;
      // Xóa active hiện tại
      parentLi.classList.remove(
        'text-primary/90',
        'border-b-4',
        'border-primary/90',
        'active',
      );
      parentLi.classList.add('text-black', 'dark:text-white');

      // Thêm active cho link khớp
      if (link.getAttribute('href') === targetHref) {
        parentLi.classList.remove('text-black', 'dark:text-white');
        parentLi.classList.add(
          'text-primary/90',
          'border-b-4',
          'border-primary/90',
          'active',
        );

        // Lưu lại số thứ tự của section đang active (index bắt đầu từ 0)
        // console.log('Active section index:', index);
        activeIndex = index % (navLinks.length / 2); // Đảm bảo index không vượt quá số lượng section
      }
    });

    // TÍNH TOÁN THANH TIẾN TRÌNH (Dựa trên số lượng section)
    if (progressBar) {
      const totalSections = navLinks.length / 2;
      // Công thức: (Vị trí hiện tại + 1) / Tổng số section * 100
      const progressPercentage = ((activeIndex + 1) / totalSections) * 100;
      progressBar.style.width = progressPercentage + '%';
    }
  }
});
