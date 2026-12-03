// Cloud sync settings (Supabase). Leave url/anonKey empty to keep the app 100% local.
// Both values are in the Supabase dashboard: Project Settings -> API (or "Connect").
// The anon / publishable key is meant to be public: the database only lets it call the
// fc_* functions from supabase/schema.sql, never read the tables directly.
window.FREECRAM_CLOUD = {
  url: "https://tvdjovurnzojnhllnkcr.supabase.co",
  anonKey: "sb_publishable_gz1uUn5W7sP3MerJQSsD7Q_OLaM2iDf", // publishable key: safe to be public
};
