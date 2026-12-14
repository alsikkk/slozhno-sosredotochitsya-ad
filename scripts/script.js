<<<<<<< HEAD
(function initTheme() {
  const theme = localStorage.getItem('theme');
  if (theme) {
    setTheme(theme);
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const currentTheme = [...document.documentElement.classList]
    .find((cn) => cn.startsWith('theme-'))
    ?.replace('theme-', '');
  const themeButtons = [
    ...document.querySelectorAll('.header__theme-menu-button'),
  ];
  setActiveButton(themeButtons, currentTheme);

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const chosenTheme = [...button.classList]
        .find((cn) => cn.includes('_type_'))
        .split('_type_')[1];
      setTheme(chosenTheme);
      setActiveButton(themeButtons, chosenTheme);
    });
  });
});

function setTheme(theme) {
  document.documentElement.className = '';
  document.documentElement.classList.add(`theme-${theme}`);
  localStorage.setItem('theme', theme);
}

function setActiveButton(buttonsArray, theme) {
  buttonsArray.forEach((button) => {
    button.classList.remove('header__theme-menu-button_active');
    button.removeAttribute('disabled');
  });
  const target = buttonsArray.find((button) =>
    button.classList.contains(`header__theme-menu-button_type_${theme}`)
  );
  if (target) {
    target.classList.add('header__theme-menu-button_active');
    target.setAttribute('disabled', true);
  } else {
    const autoButton = document.querySelector(
      '.header__theme-menu-button_type_auto'
    );
    autoButton.classList.add('header__theme-menu-button_active');
    autoButton.setAttribute('disabled', true);
  }
}
=======

const root = document.documentElement;
const storageKey = 'theme';

function applyTheme(theme) {
  root.className = `theme-${theme}`;
  localStorage.setItem(storageKey, theme);
}

function markSelectedButton(buttons, theme) {
  buttons.forEach((button) => {
    const isSelected = button.classList.contains(
      `header__theme-menu-button_type_${theme}`
    );

    button.classList.toggle(
      'header__theme-menu-button_active',
      isSelected
    );

    button.disabled = isSelected;
  });
}

function getButtonTheme(button) {
  const themeClass = [...button.classList].find((className) =>
    className.includes('_type_')
  );

  return themeClass?.split('_type_')[1];
}

const savedTheme = localStorage.getItem(storageKey);

if (savedTheme) {
  applyTheme(savedTheme);
}

document.addEventListener('DOMContentLoaded', () => {
  const buttons = Array.from(
    document.querySelectorAll('.header__theme-menu-button')
  );

  const activeTheme = [...root.classList]
    .find((className) => className.startsWith('theme-'))
    ?.slice(6);

  markSelectedButton(buttons, activeTheme || 'auto');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const theme = getButtonTheme(button);

      if (!theme) {
        return;
      }

      applyTheme(theme);
      markSelectedButton(buttons, theme);
    });
  });
});
>>>>>>> cd7ddd2 (Update project)
