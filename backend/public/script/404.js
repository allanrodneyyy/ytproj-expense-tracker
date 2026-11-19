
function toPreviousPage() {
  let previousPage = '';
  const navigationId = JSON.parse(localStorage.getItem('navigationId')) || 0;
  switch (navigationId) {
    case 0:
      previousPage = '/';
      break;
    case 1:
      previousPage = '/transactions'
      break;
    case 3:
      previousPage = '/analytics'
      break;
    case 4:
      previousPage = '/budget'
      break;
    case 5:
      previousPage = '/settings'
      break;
  }
  window.location.href = `http://localhost:5173${previousPage}`
}
