export const PENDING_SECTION_KEY = "resume-builder:pending-section";

export function scrollToSection(sectionId, pathname = "/", router) {
  const section = document.getElementById(sectionId);
  if (!section) {
    if (pathname !== "/" && router) {
      window.sessionStorage.setItem(PENDING_SECTION_KEY, sectionId);
      router.push("/", { scroll: false });
      return true;
    }

    return false;
  }

  const navbarHeight =
    document.querySelector("[data-site-navbar]")?.offsetHeight ?? 0;
  const top =
    section.getBoundingClientRect().top + window.scrollY - navbarHeight;

  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  return true;
}

export function clearPendingSection() {
  window.sessionStorage.removeItem(PENDING_SECTION_KEY);
}

export function getPendingSection() {
  return window.sessionStorage.getItem(PENDING_SECTION_KEY);
}
