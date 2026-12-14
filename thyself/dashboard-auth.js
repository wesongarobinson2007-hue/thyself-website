
import { createClient } from
  'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL =
  'https://fpkbhfwtsazyzfqbsbpn.supabase.co';

const SUPABASE_ANON_KEY =
  'sb_publishable_nhoArT08tUtAwOIltwTArg_Q9R0oTJp';

const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

// Check whether the visitor is logged in
async function protectDashboard() {
  const { data, error } =
    await supabase.auth.getSession();

  if (error || !data.session) {
    window.location.replace('auth.html');
    return;
  }

  // Display the user's name if available
  const user = data.session.user;

  const name =
    user.user_metadata?.full_name ||
    user.email;

  const welcome = document.getElementById('userWelcome');

  if (welcome) {
    welcome.textContent = `Welcome, ${name}`;
  }
}

protectDashboard();

// Logout functionality
const logoutButton =
  document.getElementById('logoutButton');

if (logoutButton) {
  logoutButton.addEventListener('click', async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    window.location.replace('auth.html');
  });
}
