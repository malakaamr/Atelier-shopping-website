// Optional Supabase browser connection example.
// Add the Supabase JS CDN and supabase-config.js before this file in your HTML.
// <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
// <script src="supabase-config.js"></script>
// <script src="supabase-client.js" defer></script>
(() => {
  if (!window.supabase || !window.ATELIER_SUPABASE_URL || !window.ATELIER_SUPABASE_ANON_KEY) {
    console.info("Supabase is not configured yet. The storefront demo continues to use local sample data.");
    return;
  }
  window.atelierSupabase = window.supabase.createClient(
    window.ATELIER_SUPABASE_URL,
    window.ATELIER_SUPABASE_ANON_KEY
  );

  // Example: load live products from Supabase.
  window.loadAtelierProducts = async function () {
    const { data, error } = await window.atelierSupabase
      .from("products")
      .select("id,name,slug,description,price,image_url,tag,categories(name)")
      .eq("is_active", true)
      .order("id");
    if (error) throw error;
    return data;
  };

  // Example: submit newsletter subscription.
  window.subscribeAtelierEmail = async function (email) {
    const normalizedEmail = email.trim().toLowerCase();
    const { error } = await window.atelierSupabase
      .from("newsletter_subscribers")
      .insert({ email: normalizedEmail });
    if (error && error.code !== "23505") throw error; // 23505 = already subscribed
    return { alreadySubscribed: error?.code === "23505" };
  };

  // Example: submit a contact message.
  window.sendAtelierMessage = async function ({ name, email, topic, message }) {
    const { error } = await window.atelierSupabase
      .from("contact_messages")
      .insert({ name: name.trim(), email: email.trim(), topic, message: message.trim() });
    if (error) throw error;
    return true;
  };
})();
