import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type RSVPEntry = {
  id?: string;
  name: string;
  attending: boolean;
  guest_count: number;
  wish: string;
  created_at?: string;
};
