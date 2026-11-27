-- ============================================================================
-- DEADLINESHIELD DATABASE SCHEMA (SUPABASE POSTGRESQL)
-- Hackathon 2026 - Education & Productivity Track
-- Developer: Devanshi Goyal
-- ============================================================================

-- Enable pgcrypto for UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PROFILES TABLE (Student accounts linked to Supabase Auth)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE,
    full_name TEXT,
    avatar_url TEXT,
    institution TEXT DEFAULT 'University / College',
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ----------------------------------------------------------------------------
-- 2. TASKS TABLE (Assignments, exams, projects, lab work, presentations)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    course TEXT,
    category TEXT NOT NULL DEFAULT 'Assignment' CHECK (category IN ('Assignment', 'Examination', 'Project', 'Lab Work', 'Presentation', 'Other')),
    description TEXT,
    notes TEXT,
    deadline TIMESTAMPTZ NOT NULL,
    effort_hours NUMERIC(5, 2) DEFAULT 3.0 CHECK (effort_hours >= 0.5),
    difficulty TEXT DEFAULT 'Medium' CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in-progress', 'completed')),
    priority_level TEXT DEFAULT 'MEDIUM' CHECK (priority_level IN ('CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'COMPLETED')),
    priority_score INTEGER DEFAULT 50,
    priority_explanation TEXT,
    ai_summary TEXT,
    ai_analysis TEXT,
    ai_starting_action TEXT,
    ai_potential_risks TEXT,
    is_ai_generated BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ----------------------------------------------------------------------------
-- 3. TASK_MILESTONES TABLE (AI & manual daily micro-steps / subtasks)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.task_milestones (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
    step_number INTEGER NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    suggested_day TEXT,
    estimated_duration TEXT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed')),
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ----------------------------------------------------------------------------
-- 4. TASK_ACTIVITY TABLE (Audit log of actions, progress & rescheduling)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.task_activity (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
    action TEXT NOT NULL, -- 'created', 'updated', 'completed', 'milestone_done', 'rescheduled'
    details TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ----------------------------------------------------------------------------
-- 5. PERFORMANCE INDEXES
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON public.tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_deadline ON public.tasks(deadline);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON public.tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_priority ON public.tasks(priority_level);
CREATE INDEX IF NOT EXISTS idx_milestones_task_id ON public.task_milestones(task_id);
CREATE INDEX IF NOT EXISTS idx_activity_task_id ON public.task_activity(task_id);

-- ----------------------------------------------------------------------------
-- 6. AUTOMATIC UPDATED_AT TRIGGER
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_tasks_updated_at ON public.tasks;
CREATE TRIGGER trigger_tasks_updated_at
    BEFORE UPDATE ON public.tasks
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.task_milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.task_activity ENABLE ROW LEVEL SECURITY;

-- Allow users to view & update their own profile
CREATE POLICY "Users can view own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

-- Tasks Policies: authenticated students access only their own tasks
-- Also allow anonymous access for guest demo sessions when user_id is null
CREATE POLICY "Users can view own tasks"
    ON public.tasks FOR SELECT
    USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can insert own tasks"
    ON public.tasks FOR INSERT
    WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update own tasks"
    ON public.tasks FOR UPDATE
    USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can delete own tasks"
    ON public.tasks FOR DELETE
    USING (auth.uid() = user_id OR user_id IS NULL);

-- Milestones Policies
CREATE POLICY "Users can view milestones for accessible tasks"
    ON public.task_milestones FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.tasks
            WHERE tasks.id = task_milestones.task_id
            AND (tasks.user_id = auth.uid() OR tasks.user_id IS NULL)
        )
    );

CREATE POLICY "Users can manage milestones for accessible tasks"
    ON public.task_milestones FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.tasks
            WHERE tasks.id = task_milestones.task_id
            AND (tasks.user_id = auth.uid() OR tasks.user_id IS NULL)
        )
    );

-- ----------------------------------------------------------------------------
-- 8. INITIAL SEED DATA FOR DEMO PURPOSES
-- ----------------------------------------------------------------------------
-- Note: The application API also provides /api/tasks/seed to populate demo tasks
-- automatically on first launch if the database is fresh.
