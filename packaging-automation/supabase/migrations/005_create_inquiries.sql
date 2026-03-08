-- Migration: Create inquiries table
-- Stores chat/inquiry form submissions

CREATE TABLE IF NOT EXISTS inquiries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    session_id TEXT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    source TEXT DEFAULT 'chat_widget' CHECK (source IN ('chat_widget', 'contact_form', 'email', 'phone')),
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved', 'archived')),
    assigned_to UUID,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for session lookups
CREATE INDEX IF NOT EXISTS idx_inquiries_session ON inquiries(session_id);

-- Create index for status filtering
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);

-- Create index for created_at sorting
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);

-- Enable Row Level Security
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts from anon users
CREATE POLICY "Allow anonymous inserts" ON inquiries
    FOR INSERT TO anon
    WITH CHECK (true);

-- Create policy to allow select for authenticated users
CREATE POLICY "Allow authenticated select" ON inquiries
    FOR SELECT TO authenticated
    USING (true);

-- Create trigger to update updated_at
CREATE TRIGGER update_inquiries_updated_at
    BEFORE UPDATE ON inquiries
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
