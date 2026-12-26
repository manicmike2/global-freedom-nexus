ALTER TABLE public.contact_us_submissions
  ADD CONSTRAINT contact_us_full_name_length CHECK (char_length(full_name) <= 120),
  ADD CONSTRAINT contact_us_email_format CHECK (
    char_length(email) <= 254
    AND btrim(email) ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  ),
  ADD CONSTRAINT contact_us_phone_length CHECK (char_length(phone) <= 40),
  ADD CONSTRAINT contact_us_i_am_length CHECK (char_length(i_am) <= 60),
  ADD CONSTRAINT contact_us_primary_interest_length CHECK (char_length(primary_interest) <= 60),
  ADD CONSTRAINT contact_us_help_message_length CHECK (char_length(help_message) <= 5000);

REVOKE ALL ON public.contact_us_submissions FROM PUBLIC, anon, authenticated;
GRANT INSERT (full_name, email, phone, i_am, primary_interest, help_message)
  ON public.contact_us_submissions TO anon, authenticated;
GRANT ALL ON public.contact_us_submissions TO service_role;