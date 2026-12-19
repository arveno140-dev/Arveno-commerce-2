
const SUPABASE_URL = "https://qoowmhxfyvniddotpcjv.supabase.co/rest/v1/";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_53NRN1N8DV3M69fkRK5dVw_3DZ8gEkB";

const { createClient } = supabase;

window.arvenoDB = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.arvenoDB
  .from("products")
  .select("id")
  .limit(1)
  .then(({ data, error }) => {
    if (error) {
      console.error("ARVENO CONNECTION ERROR:", error);
    } else {
      console.log("ARVENO SUPABASE CONNECTED!", data);
    }
  });

