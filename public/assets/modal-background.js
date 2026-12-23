// An ARIA modal must also prevent interaction with the page behind it.
// Preserve any previous inert state instead of making unrelated content interactive on close.
export function inertBackground(drawer, backdrop) {
  const previous = [];
  for (const element of drawer.parentElement?.children ?? []) {
    if (element === drawer || element === backdrop || element.tagName === 'SCRIPT') continue;
    previous.push([element, element.inert]);
    element.inert = true;
  }
  return () => {
    for (const [element, wasInert] of previous) element.inert = wasInert;
  };
}
