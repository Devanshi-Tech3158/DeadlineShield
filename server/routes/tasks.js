/**
 * REST API Routes for Tasks & Milestones
 * Supports Supabase PostgreSQL with graceful fallback
 */

const express = require('express');
const router = express.Router();
const { supabase, isConfigured } = require('../db/supabase');
const { calculatePriority } = require('../utils/priorityEngine');
const { calculateDeadlineRisk } = require('../utils/riskDetector');
const { sanitizeString } = require('../utils/validation');

/**
 * GET /api/tasks
 * Returns all tasks and their milestones
 */
router.get('/', async (req, res) => {
  try {
    if (!isConfigured() || !supabase) {
      return res.json({
        success: true,
        isCloud: false,
        message: 'Running in Local Storage Mode (Supabase not configured)',
        tasks: []
      });
    }

    const { data: tasks, error: tasksError } = await supabase
      .from('tasks')
      .select('*')
      .order('deadline', { ascending: true });

    if (tasksError) {
      console.warn('[Tasks API] Supabase query error:', tasksError.message);
      return res.status(500).json({ success: false, error: tasksError.message });
    }

    if (!tasks || tasks.length === 0) {
      return res.json({ success: true, isCloud: true, tasks: [] });
    }

    // Fetch milestones for all tasks
    const taskIds = tasks.map(t => t.id);
    const { data: milestones, error: mError } = await supabase
      .from('task_milestones')
      .select('*')
      .in('task_id', taskIds)
      .order('step_number', { ascending: true });

    if (mError) {
      console.warn('[Tasks API] Milestones query error:', mError.message);
    }

    // Group milestones by task_id
    const milestoneMap = {};
    (milestones || []).forEach(m => {
      if (!milestoneMap[m.task_id]) milestoneMap[m.task_id] = [];
      milestoneMap[m.task_id].push({
        id: m.id,
        stepNumber: m.step_number,
        title: m.title,
        description: m.description,
        suggestedDay: m.suggested_day,
        estimatedDuration: m.estimated_duration,
        status: m.status
      });
    });

    const enrichedTasks = tasks.map(t => {
      const taskMilestones = milestoneMap[t.id] || [];
      const priorityInfo = calculatePriority({
        title: t.title,
        course: t.course,
        category: t.category,
        effortHours: t.effort_hours,
        difficulty: t.difficulty,
        deadline: t.deadline,
        status: t.status
      });

      const riskInfo = calculateDeadlineRisk({
        deadline: t.deadline,
        effortHours: t.effort_hours,
        status: t.status,
        subtasks: taskMilestones
      });

      return {
        id: t.id,
        title: t.title,
        course: t.course,
        category: t.category,
        description: t.description,
        notes: t.notes,
        deadline: t.deadline,
        effortHours: t.effort_hours,
        difficulty: t.difficulty,
        status: t.status,
        priorityInfo,
        riskInfo,
        aiSummary: t.ai_summary,
        aiAnalysis: t.ai_analysis,
        aiStartingAction: t.ai_starting_action,
        aiPotentialRisks: t.ai_potential_risks,
        isAiGenerated: t.is_ai_generated,
        subtasks: taskMilestones,
        createdAt: t.created_at,
        updatedAt: t.updated_at
      };
    });

    return res.json({
      success: true,
      isCloud: true,
      tasks: enrichedTasks
    });
  } catch (err) {
    console.error('[Tasks API Error]', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * POST /api/tasks
 * Create a new task in Supabase
 */
router.post('/', async (req, res) => {
  try {
    const { title, course, category, description, notes, deadline, effortHours, difficulty, status, subtasks } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({ success: false, error: 'Task title is required.' });
    }
    if (!deadline) {
      return res.status(400).json({ success: false, error: 'Deadline date/time is required.' });
    }

    const priorityInfo = calculatePriority({
      title,
      course,
      category,
      effortHours,
      difficulty,
      deadline,
      status: status || 'pending'
    });

    if (!isConfigured() || !supabase) {
      return res.json({
        success: true,
        isCloud: false,
        message: 'Saved in local mode (Supabase not configured)',
        task: {
          id: `task-local-${Date.now()}`,
          title: sanitizeString(title, 200),
          course: sanitizeString(course, 100),
          category: category || 'Assignment',
          description: sanitizeString(description, 1000),
          notes: sanitizeString(notes, 500),
          deadline: new Date(deadline).toISOString(),
          effortHours: parseFloat(effortHours) || 3,
          difficulty: difficulty || 'Medium',
          status: status || 'pending',
          priorityInfo,
          subtasks: Array.isArray(subtasks) ? subtasks : []
        }
      });
    }

    const taskRow = {
      title: sanitizeString(title, 200),
      course: sanitizeString(course, 100),
      category: category || 'Assignment',
      description: sanitizeString(description, 1000),
      notes: sanitizeString(notes, 500),
      deadline: new Date(deadline).toISOString(),
      effort_hours: parseFloat(effortHours) || 3,
      difficulty: difficulty || 'Medium',
      status: status || 'pending',
      priority_level: priorityInfo.level,
      priority_score: priorityInfo.score,
      priority_explanation: priorityInfo.explanation
    };

    const { data: createdTask, error: insertError } = await supabase
      .from('tasks')
      .insert([taskRow])
      .select()
      .single();

    if (insertError) {
      console.error('[Tasks API] Insert error:', insertError.message);
      return res.status(500).json({ success: false, error: insertError.message });
    }

    // Insert milestones if provided
    let insertedMilestones = [];
    if (Array.isArray(subtasks) && subtasks.length > 0) {
      const milestoneRows = subtasks.map((s, idx) => ({
        task_id: createdTask.id,
        step_number: s.stepNumber || idx + 1,
        title: sanitizeString(s.title, 200),
        description: sanitizeString(s.description, 500),
        suggested_day: s.suggestedDay || `Day ${idx + 1}`,
        estimated_duration: s.estimatedDuration || '1.5 hours',
        status: s.status || 'pending'
      }));

      const { data: mData } = await supabase
        .from('task_milestones')
        .insert(milestoneRows)
        .select();

      insertedMilestones = mData || [];
    }

    return res.status(201).json({
      success: true,
      isCloud: true,
      task: {
        ...createdTask,
        priorityInfo,
        subtasks: insertedMilestones
      }
    });
  } catch (err) {
    console.error('[Tasks API Error]', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * PUT /api/tasks/:id
 * Update an existing task
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, course, category, description, notes, deadline, effortHours, difficulty, status } = req.body;

    const priorityInfo = calculatePriority({
      title,
      course,
      category,
      effortHours,
      difficulty,
      deadline,
      status: status || 'pending'
    });

    if (!isConfigured() || !supabase) {
      return res.json({ success: true, isCloud: false, message: 'Updated locally' });
    }

    const updatePayload = {
      title: sanitizeString(title, 200),
      course: sanitizeString(course, 100),
      category: category || 'Assignment',
      description: sanitizeString(description, 1000),
      notes: sanitizeString(notes, 500),
      deadline: new Date(deadline).toISOString(),
      effort_hours: parseFloat(effortHours) || 3,
      difficulty: difficulty || 'Medium',
      status: status || 'pending',
      priority_level: priorityInfo.level,
      priority_score: priorityInfo.score,
      priority_explanation: priorityInfo.explanation,
      updated_at: new Date().toISOString()
    };

    const { data: updated, error } = await supabase
      .from('tasks')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return res.status(500).json({ success: false, error: error.message });
    }

    return res.json({ success: true, isCloud: true, task: { ...updated, priorityInfo } });
  } catch (err) {
    console.error('[Tasks API Error]', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * DELETE /api/tasks/:id
 * Delete a task
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!isConfigured() || !supabase) {
      return res.json({ success: true, isCloud: false, message: 'Deleted locally' });
    }

    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) {
      return res.status(500).json({ success: false, error: error.message });
    }

    return res.json({ success: true, isCloud: true, message: 'Task deleted from cloud' });
  } catch (err) {
    console.error('[Tasks API Error]', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * PATCH /api/tasks/:id/status
 * Toggle completion status
 */
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'in-progress', 'completed'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status' });
    }

    if (!isConfigured() || !supabase) {
      return res.json({ success: true, isCloud: false, status });
    }

    const { data: task, error } = await supabase
      .from('tasks')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) return res.status(500).json({ success: false, error: error.message });

    // If completed, complete milestones
    if (status === 'completed') {
      await supabase
        .from('task_milestones')
        .update({ status: 'completed', completed_at: new Date().toISOString() })
        .eq('task_id', id);
    }

    return res.json({ success: true, isCloud: true, status: task.status });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
