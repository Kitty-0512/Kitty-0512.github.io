const aboutDialog = document.getElementById('folder-dialog');
const aboutReadButton = document.getElementById('about-read');
const aboutBackButton = document.getElementById('about-back');
const aboutContent = document.getElementById('folder-content');

function setAboutExpanded(expanded) {
  aboutDialog.classList.toggle('is-about-expanded', expanded);
  aboutReadButton.setAttribute('aria-expanded', String(expanded));
  aboutContent.scrollTop = 0;
  (expanded ? aboutBackButton : aboutReadButton).focus();
}

aboutReadButton.addEventListener('click', () => setAboutExpanded(true));
aboutBackButton.addEventListener('click', () => setAboutExpanded(false));
aboutDialog.addEventListener('close', () => {
  aboutDialog.classList.remove('is-about-expanded');
  aboutReadButton.setAttribute('aria-expanded', 'false');
});
