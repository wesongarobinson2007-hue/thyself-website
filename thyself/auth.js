// THYSELF authentication frontend — Supabase Auth
// 1) Create a project at https://supabase.com
// 2) Copy the Project URL and anon/public key from Project Settings > API.
// 3) Replace the two placeholder values below. Never put a service_role key in browser code.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://fpkbhfwtsazyzfqbsbpn.supabase.co';

const SUPABASE_ANON_KEY = 'sb_publishable_nhoArT08tUtAwOIltwTArg_Q9R0oTJp';

// Check whether valid-looking credentials have been provided
const configured =
    SUPABASE_URL.startsWith('https://') &&
    SUPABASE_URL.endsWith('.supabase.co') &&
    SUPABASE_ANON_KEY.startsWith('sb_publishable_');

const supabase = configured
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

const $ = (id) => document.getElementById(id);
const form = $('authForm');
const loginTab = $('loginTab');
const signupTab = $('signupTab');
const notice = $('notice');
let mode = 'login';

$('year').textContent = new Date().getFullYear();

function showNotice(message, type = 'info') {
  notice.textContent = message;
  notice.className = `notice ${type}`;
  notice.hidden = false;
}
function clearNotice() {
  notice.textContent = '';
  notice.className = 'notice';
  notice.hidden = true;
}
function setMode(nextMode) {
  mode = nextMode;
  const signup = mode === 'signup';
  loginTab.classList.toggle('active', !signup);
  signupTab.classList.toggle('active', signup);
  loginTab.setAttribute('aria-selected', String(!signup));
  signupTab.setAttribute('aria-selected', String(signup));
  $('nameField').hidden = !signup;
  $('confirmField').hidden = !signup;
  $('termsRow').hidden = !signup;
  $('passwordHint').hidden = !signup;
  $('forgotPassword').hidden = signup;
  $('fullName').required = signup;
  $('confirmPassword').required = signup;
  $('agreeTerms').required = signup;
  $('password').autocomplete = signup ? 'new-password' : 'current-password';
  $('formEyebrow').textContent = signup ? 'START YOUR JOURNEY' : 'WELCOME BACK';
  $('formTitle').textContent = signup ? 'Create your account' : 'Sign in to your space';
  $('formSubtitle').textContent = signup ? 'A more intentional life starts with one small step.' : 'Continue building a life by design.';
  $('submitButton').innerHTML = signup ? 'Create account <span aria-hidden="true">→</span>' : 'Login <span aria-hidden="true">→</span>';
  $('switchCopy').innerHTML = signup
    ? 'Already have an account? <button class="text-button" id="switchMode" type="button">Login</button>'
    : 'New to THYSELF? <button class="text-button" id="switchMode" type="button">Create an account</button>';
  $('switchMode').addEventListener('click', () => setMode(signup ? 'login' : 'signup'));
  clearNotice();
}

loginTab.addEventListener('click', () => setMode('login'));
signupTab.addEventListener('click', () => setMode('signup'));
$('switchMode').addEventListener('click', () => setMode('signup'));

document.querySelectorAll('[data-toggle-password]').forEach((button) => {
  button.addEventListener('click', () => {
    const input = $(button.dataset.togglePassword);
    const reveal = input.type === 'password';
    input.type = reveal ? 'text' : 'password';
    button.textContent = reveal ? 'Hide' : 'Show';
    button.setAttribute('aria-label', `${reveal ? 'Hide' : 'Show'} ${input.id === 'password' ? 'password' : 'confirmation password'}`);
  });
});

function validateForm() {
  const email = $('email').value.trim();
  const password = $('password').value;
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) return 'Enter a valid email address.';
  if (password.length < 8) return 'Your password must contain at least 8 characters.';
  if (mode === 'signup') {
    if ($('fullName').value.trim().length < 2) return 'Enter your full name.';
    if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) return 'Use a password containing at least one letter and one number.';
    if (password !== $('confirmPassword').value) return 'Your passwords do not match.';
    if (!$('agreeTerms').checked) return 'Please agree to the Terms of Service and Privacy Policy.';
  }
  return null;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearNotice();
  const validationError = validateForm();
  if (validationError) return showNotice(validationError, 'error');
  if (!configured) {
    return showNotice('Setup required: add your Supabase Project URL and anon/public key in auth.js before using account authentication.', 'info');
  }

  const button = $('submitButton');
  button.disabled = true;
  button.textContent = mode === 'signup' ? 'Creating account…' : 'Signing in…';
  const email = $('email').value.trim();
  const password = $('password').value;

  try {
    if (mode === 'signup') {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: $('fullName').value.trim() },
          emailRedirectTo: new URL('auth.html', window.location.href).href
        }
      });
      if (error) throw error;
      if (data.session) {
        showNotice('Your account is ready. Taking you to your THYSELF workspace…', 'success');
        window.location.assign('index.html');
      } else {
        showNotice('Account created. Check your email for the confirmation link, then return here to log in.', 'success');
        setMode('login');
        $('email').value = email;
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      showNotice('Login successful. Welcome back.', 'success');
      window.location.assign('index.html');
    }
  } catch (error) {
    const message = error?.message || 'Something went wrong. Please try again.';
    showNotice(message, 'error');
  } finally {
    button.disabled = false;
    button.innerHTML = mode === 'signup' ? 'Create account <span aria-hidden="true">→</span>' : 'Login <span aria-hidden="true">→</span>';
  }
});

$('forgotPassword').addEventListener('click', async () => {
  clearNotice();
  const email = $('email').value.trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) return showNotice('Enter your email address first, then select Forgot password.', 'error');
  if (!configured) return showNotice('Add your Supabase project details in auth.js to enable password recovery.', 'info');
  const button = $('forgotPassword');
  button.disabled = true;
  try {
    const redirectTo = new URL('reset-password.html', window.location.href).href;
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) throw error;
    showNotice('If an account exists for that email, a password-reset link will be sent.', 'success');
  } catch (error) {
    showNotice(error.message || 'Could not send the reset email. Please try again.', 'error');
  } finally {
    button.disabled = false;
  }
});

// If a valid Supabase session already exists, skip the login screen.
if (configured) {
  supabase.auth.getSession().then(({ data }) => {
    if (data.session && !window.location.hash.includes('type=recovery')) {
      window.location.replace('index.html');
    }
  });
}
