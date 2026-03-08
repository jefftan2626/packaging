-- Migration: Create subscribers table
-- Stores newsletter subscribers

CREATE TABLE IF NOT EXISTS subscribers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    industry TEXT,
    subscribed BOOLEAN DEFAULT true,
    subscription_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    unsubscribed_at TIMESTAMP WITH TIME ZONE,
    ip_address INET,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for email lookups
CREATE INDEX IF NOT EXISTS idx_subscribers_email ON subscribers(email);

-- Create index for active subscribers
CREATE INDEX IF NOT EXISTS idx_subscribers_active ON subscribers(subscribed) WHERE subscribed = true;

-- Enable Row Level Security
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts from anon users
CREATE POLICY "Allow anonymous inserts" ON subscribers
    FOR INSERT TO anon
    WITH CHECK (true);

-- Create policy to allow read for authenticated users only
CREATE POLICY "Allow authenticated select" ON subscribers
    FOR SELECT TO authenticated
    USING (true);

-- Create policy to allow users to unsubscribe (update their own record)
CREATE POLICY "Allow users to unsubscribe" ON subscribers
    FOR UPDATE TO anon
    USING (email = current_setting('app.current_email', true))
    WITH CHECK (true);

-- Create trigger to update updated_at
CREATE TRIGGER update_subscribers_updated_at
    BEFORE UPDATE ON subscribers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
