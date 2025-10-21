import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://oniwoxzbfikvedyccntl.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9uaXdveHpiZmlrdmVkeWNjbnRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4Njk4NzYsImV4cCI6MjA3NDQ0NTg3Nn0.OvF2ouESmAbC63H6CX5f4GhEwba1gBDSts2JaR2Ug60";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
