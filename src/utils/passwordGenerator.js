const CHARSETS = {
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{}|;:,.<>?',
};

export function generatePassword(length = 16, options = {}) {
  const {
    lowercase = true,
    uppercase = true,
    numbers = true,
    symbols = true,
  } = options;

  let charset = '';
  if (lowercase) charset += CHARSETS.lowercase;
  if (uppercase) charset += CHARSETS.uppercase;
  if (numbers) charset += CHARSETS.numbers;
  if (symbols) charset += CHARSETS.symbols;

  if (!charset) {
    charset = CHARSETS.lowercase + CHARSETS.numbers;
  }

  const values = crypto.getRandomValues(new Uint32Array(length));
  return Array.from(values, (value) => charset[value % charset.length]).join('');
}
