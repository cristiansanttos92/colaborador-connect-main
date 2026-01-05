-- Create colaboradores table
CREATE TABLE public.colaboradores (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  matricula VARCHAR(50) NOT NULL UNIQUE,
  setor VARCHAR(100),
  cargo VARCHAR(100),
  tipo VARCHAR(50),
  status VARCHAR(50) DEFAULT 'Ativo',
  foto_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security (public access since no auth)
ALTER TABLE public.colaboradores ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (no auth required)
CREATE POLICY "Allow public read access" 
ON public.colaboradores 
FOR SELECT 
USING (true);

CREATE POLICY "Allow public insert access" 
ON public.colaboradores 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Allow public update access" 
ON public.colaboradores 
FOR UPDATE 
USING (true);

CREATE POLICY "Allow public delete access" 
ON public.colaboradores 
FOR DELETE 
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_colaboradores_updated_at
BEFORE UPDATE ON public.colaboradores
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for photos
INSERT INTO storage.buckets (id, name, public) 
VALUES ('colaboradores-fotos', 'colaboradores-fotos', true);

-- Storage policies for public access
CREATE POLICY "Allow public read access on photos"
ON storage.objects
FOR SELECT
USING (bucket_id = 'colaboradores-fotos');

CREATE POLICY "Allow public upload photos"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'colaboradores-fotos');

CREATE POLICY "Allow public update photos"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'colaboradores-fotos');

CREATE POLICY "Allow public delete photos"
ON storage.objects
FOR DELETE
USING (bucket_id = 'colaboradores-fotos');