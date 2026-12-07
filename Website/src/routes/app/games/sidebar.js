
export function initializeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const accordion = document.getElementById('sidebarAccordion');
  const toggleButtons = document.querySelectorAll('[data-sidebar-toggle]');
  const smallScreen = window.matchMedia('(max-width: 767.98px)');
  const STORAGE_KEY = 'sidebar-toggled';

  if (!sidebar || !accordion) return;

  function closeMenus() {
    accordion.querySelectorAll('.collapse.show').forEach((el) => {
      bootstrap.Collapse.getOrCreateInstance(el, { toggle: false }).hide();
    });
  }

  function setToggled(collapsed, { save = true } = {}) {
    sidebar.classList.toggle('toggled', collapsed);
    toggleButtons.forEach((btn) => btn.setAttribute('aria-expanded', String(!collapsed)));

    if (collapsed) closeMenus(); // open menus would otherwise float as flyouts

    if (save) {
      try {
        localStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0');
      } catch (_) {
        /* storage may be blocked; the sidebar still works */
      }
    }
  }

  // Initial state: collapsed on small screens, otherwise whatever the user chose last time
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (_) {}
  setToggled(smallScreen.matches || saved === '1', { save: false });

  // Collapse automatically when the window shrinks to phone/tablet width
  const handleScreenChange = (e) => {
    if (e.matches) setToggled(true, { save: false });
  };
  smallScreen.addEventListener('change', handleScreenChange);

  // Toggle buttons (round button on desktop, hamburger on small screens)
  const handleToggle = () => setToggled(!sidebar.classList.contains('toggled'));
  toggleButtons.forEach((btn) => btn.addEventListener('click', handleToggle));

  // While collapsed, clicking anywhere outside the sidebar closes an open flyout
  const handleDocumentClick = (e) => {
    if (sidebar.classList.contains('toggled') && !sidebar.contains(e.target)) {
      closeMenus();
    }
  };
  document.addEventListener('click', handleDocumentClick);

  return () => {
    smallScreen.removeEventListener('change', handleScreenChange);
    toggleButtons.forEach((btn) => btn.removeEventListener('click', handleToggle));
    document.removeEventListener('click', handleDocumentClick);
  };
}
