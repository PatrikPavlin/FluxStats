// Browsers clear a select's current value when assigning a value that is not an option.
// Ignore stale or malformed shared URL parameters rather than emitting invalid API requests.
export function applySharedValue(field, value) {
  if (field.options && !Array.from(field.options).some((option) => option.value === value)) {
    return;
  }
  field.value = value;
}
