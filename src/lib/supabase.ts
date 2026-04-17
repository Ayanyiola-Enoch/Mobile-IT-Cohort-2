import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://dtdsknwaqopovwqtdjhh.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0ZHNrbndhcW9wb3Z3cXRkamhoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2MTkxMzUsImV4cCI6MjA5MDE5NTEzNX0.Xpr5pkn1AJpvyAZZlTtZ0K2tWIbgiu2YUqlFMxIcVUY";

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: AsyncStorage as any,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
