-- Migration: Create projects table
-- Stores project gallery items

CREATE TABLE IF NOT EXISTS projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    client_name TEXT,
    location TEXT,
    industry TEXT,
    description TEXT,
    images TEXT[],
    featured BOOLEAN DEFAULT false,
    completion_date DATE,
    project_year INTEGER,
    tags TEXT[],
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for featured projects
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured) WHERE featured = true;

-- Create index for active projects
CREATE INDEX IF NOT EXISTS idx_projects_active ON projects(is_active) WHERE is_active = true;

-- Create index for industry filtering
CREATE INDEX IF NOT EXISTS idx_projects_industry ON projects(industry);

-- Create index for year filtering
CREATE INDEX IF NOT EXISTS idx_projects_year ON projects(project_year);

-- Create index for display order
CREATE INDEX IF NOT EXISTS idx_projects_order ON projects(display_order);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Create policy to allow read access for all users
CREATE POLICY "Allow public read" ON projects
    FOR SELECT TO anon, authenticated
    USING (is_active = true);

-- Create policy to allow full access for authenticated users
CREATE POLICY "Allow authenticated full access" ON projects
    FOR ALL TO authenticated
    USING (true)
    WITH CHECK (true);

-- Create trigger to update updated_at
CREATE TRIGGER update_projects_updated_at
    BEFORE UPDATE ON projects
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
