CREATE TABLE public.property_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  request_type text NOT NULL DEFAULT '',
  city_budget text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  language text NOT NULL DEFAULT 'fr',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.property_requests TO service_role;
ALTER TABLE public.property_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX property_requests_created_at_idx ON public.property_requests (created_at DESC);