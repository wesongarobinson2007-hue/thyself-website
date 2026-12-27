/* Optional Supabase cloud backup for THYSELF timetable data. */
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
const SUPABASE_URL='https://fpkbhfwtsazyzfqbsbpn.supabase.co';
const SUPABASE_PUBLISHABLE_KEY='sb_publishable_nhoArT08tUtAwOIltwTArg_Q9R0oTJp';
const supabase=createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
async function currentUser(){const {data,error}=await supabase.auth.getUser();if(error)throw error;if(!data.user)throw new Error('Please sign in to THYSELF before using cloud sync.');return data.user;}
window.ThyselfCloudSync={
 async save(payload){const user=await currentUser();const {error}=await supabase.from('thyself_timetable_data').upsert({user_id:user.id,payload,updated_at:new Date().toISOString()},{onConflict:'user_id'});if(error)throw error;return true;},
 async load(){const user=await currentUser();const {data,error}=await supabase.from('thyself_timetable_data').select('payload,updated_at').eq('user_id',user.id).maybeSingle();if(error)throw error;return data?.payload||null;}
};
