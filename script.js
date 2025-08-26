function firstChar(str) {
  // Trim leading spaces and check first character
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== ' ') {
      return str[i];
    }
  }
  // If no non-space character found, return empty string
  return '';
}

