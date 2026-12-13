export function getSearchParams(searchParams) {
  return new URLSearchParams(searchParams);
}

export function getParam(searchParams, key) {
  return searchParams.get(key);
}
