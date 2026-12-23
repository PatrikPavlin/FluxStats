// Refresh the derived snippets synchronously before a copy operation, even if
// the preview update was debounced after typing into a text field.
export function currentSnippet(refresh, target) {
  refresh();
  return target?.textContent || '';
}
