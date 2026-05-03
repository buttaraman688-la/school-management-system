const supabaseUrl = "https://oflbdpyzsbdtzalxmqsy.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9mbGJkcHl6c2JkdHphbHhtcXN5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3OTc5NDIsImV4cCI6MjA5MzM3Mzk0Mn0.cQIDZ879fjg7XdYGQnc9DzKQusz0bolq9e_d10Emrh8";

// Using the CDN version accessed via window.supabase
export const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
