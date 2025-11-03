function scrollToTop(className) {
  const scrollableElement = document.querySelector(className);
  if (scrollableElement) {
    scrollableElement.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}

export default scrollToTop;
