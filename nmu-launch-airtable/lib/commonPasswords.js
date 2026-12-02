// A short list of very common passwords. Anything on this list is refused, along with anything that is only
// a common word plus digits. (The 12-character minimum already rules out most of the usual short ones.)
// Optional extra check: set AUTH_HIBP=1 to also check Have I Been Pwned (sends only a 5-character hash prefix).
const COMMON = `password passw0rd p@ssw0rd p@ssword password1 password12 password123 password1234 password12345 passwordpassword
123456 1234567 12345678 123456789 1234567890 12345678910 123456789012 111111111111 000000000000 123123123123 abcdefghijkl
qwerty qwerty123 qwertyuiop qwertyuiop123 qwertyqwerty qwerty123456 asdfghjkl asdfghjkl123 zxcvbnm1234 1q2w3e4r5t6y 1q2w3e4r5t6y7u
iloveyou iloveyou123 letmein letmein12345 welcome welcome123 welcome12345 welcomewelcome admin admin123 administrator adminadmin1234
changeme changeme123 changeme1234 changemenow trustno1 trustno1trustno1 monkey monkey123 dragon dragon123 football football123
baseball baseball123 superman superman123 batman batman123 sunshine sunshine123 princess princess123 whatever whatever123
nomoreunder nomoreunder1 nomoreunder123 nomoreunder1234 nmuplanner nmuprogram swimsafely swimsafely123 learntoswim learntoswim123
seattle seattle123 washington washington123 12341234 1234512345 11111111 22222222 99999999 987654321 9876543210 0123456789
passwordpassword1 mypassword mypassword1 mypassword123 mypassword1234 thisisapassword letmeinletmein starwars123 pokemon123
internet123 computer123 football1234 baseball1234 basketball123 michael123 jordan123 jessica123 charlie123 donald123`.split(/\s+/);
const SET = new Set(COMMON.map(s => s.toLowerCase()));

export function passwordProblem(pw, email = '') {
  const p = String(pw || '');
  if (p.length < 12) return 'Use at least 12 characters.';
  if (p.length > 200) return 'Use 200 characters or fewer.';
  const low = p.toLowerCase();
  if (SET.has(low)) return 'That password is too common. Choose something harder to guess.';
  const stripped = low.replace(/[0-9!@#$%^&*._-]+$/g, '');
  if (SET.has(stripped) || /^(.)\1+$/.test(p)) return 'That password is too easy to guess. Try a few unrelated words.';
  const local = String(email).toLowerCase().split('@')[0];
  if (local && local.length >= 4 && low.includes(local)) return 'Do not use your email name in your password.';
  return '';
}

// Optional leaked-password check using the k-anonymity range API: only the first 5 characters of the SHA-1 leave the server.
export async function pwnedCount(pw) {
  if (process.env.AUTH_HIBP !== '1') return 0;
  try {
    const { createHash } = await import('node:crypto');
    const h = createHash('sha1').update(pw).digest('hex').toUpperCase();
    const r = await fetch(`https://api.pwnedpasswords.com/range/${h.slice(0, 5)}`, { headers: { 'Add-Padding': 'true' } });
    if (!r.ok) return 0;
    const line = (await r.text()).split('\n').find(l => l.startsWith(h.slice(5)));
    return line ? parseInt(line.split(':')[1], 10) || 0 : 0;
  } catch (e) { return 0; }
}
