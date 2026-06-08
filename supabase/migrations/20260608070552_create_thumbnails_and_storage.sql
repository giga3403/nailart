-- Create the thumbnails table
CREATE TABLE thumbnails (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  prompt text NOT NULL,
  image_url text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- Set up Row Level Security (RLS) for thumbnails table
ALTER TABLE thumbnails ENABLE ROW LEVEL SECURITY;

-- Allow users to view their own thumbnails
CREATE POLICY "Users can view their own thumbnails"
ON thumbnails FOR SELECT
USING (auth.uid() = user_id);

-- Allow users to insert their own thumbnails
CREATE POLICY "Users can insert their own thumbnails"
ON thumbnails FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Allow users to delete their own thumbnails
CREATE POLICY "Users can delete their own thumbnails"
ON thumbnails FOR DELETE
USING (auth.uid() = user_id);

-- Create the images storage bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('images', 'images', true);

-- Storage bucket RLS policies for 'images'
-- Allow public access to read images (since public=true in bucket settings, standard policy allows read)
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'images');

-- Allow authenticated users to upload images to the 'images' bucket
CREATE POLICY "Users can upload images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'images' 
  AND auth.role() = 'authenticated'
);

-- Allow users to update their own images
CREATE POLICY "Users can update their own images"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'images' 
  AND auth.uid() = owner
);

-- Allow users to delete their own images
CREATE POLICY "Users can delete their own images"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'images' 
  AND auth.uid() = owner
);
