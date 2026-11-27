/**
 * DeadlineShield Deadline Risk Detector
 * Mathematical workload pressure and deadline risk evaluation
 */

function calculateDeadlineRisk(task, referenceDate = new Date()) {
  const now = new Date(referenceDate);

  if (task.status === 'completed') {
    return {
      riskLevel: 'COMPLETED',
      riskScore: 0,
      badgeClass: 'risk-completed',
      workloadPressurePct: 0,
      remainingEffortHours: 0,
      availableHours: 0,
      riskExplanation: 'Task is completed! Zero deadline risk.',
      recommendedAction: 'Great job staying ahead of schedule.'
    };
  }

  const deadline = new Date(task.deadline);
  if (isNaN(deadline.getTime())) {
    return {
      riskLevel: 'SAFE',
      riskScore: 10,
      badgeClass: 'risk-safe',
      workloadPressurePct: 0,
      remainingEffortHours: 0,
      availableHours: 999,
      riskExplanation: 'No deadline set. Risk is low.',
      recommendedAction: 'Set a deadline to enable risk protection.'
    };
  }

  const msRemaining = deadline.getTime() - now.getTime();
  const availableHours = msRemaining / (1000 * 60 * 60);

  // Overdue check
  if (availableHours <= 0) {
    const overdueHours = Math.abs(Math.round(availableHours));
    return {
      riskLevel: 'OVERDUE',
      riskScore: 100,
      badgeClass: 'risk-critical',
      workloadPressurePct: 100,
      remainingEffortHours: parseFloat(task.effortHours) || 2,
      availableHours: 0,
      riskExplanation: `OVERDUE by ${overdueHours > 24 ? Math.floor(overdueHours / 24) + ' day(s)' : overdueHours + ' hour(s)'}! Deadline has already passed.`,
      recommendedAction: 'Submit current progress immediately or contact your professor for a late extension.'
    };
  }

  // Calculate remaining effort based on completed subtasks/milestones
  const effortHours = Math.max(0.5, parseFloat(task.effortHours) || 3);
  let progressRatio = 0;

  const milestones = task.subtasks || task.task_milestones || [];
  if (Array.isArray(milestones) && milestones.length > 0) {
    const completedCount = milestones.filter(m => m.status === 'completed').length;
    progressRatio = completedCount / milestones.length;
  } else if (task.status === 'in-progress') {
    progressRatio = 0.25;
  }

  const remainingEffortHours = Math.max(0.25, Math.round((effortHours * (1 - progressRatio)) * 10) / 10);

  // Workload pressure: ratio of remaining work to total available time
  // If task needs 8 hours and only 10 hours remain, workload pressure is 80%!
  const workloadPressurePct = Math.min(100, Math.round((remainingEffortHours / Math.max(availableHours, 0.5)) * 100));

  let riskLevel = 'SAFE';
  let badgeClass = 'risk-safe';
  let riskScore = 15;
  let recommendedAction = '';

  if (availableHours <= 12 || workloadPressurePct >= 65 || (availableHours <= 24 && remainingEffortHours >= 4)) {
    riskLevel = 'HIGH_RISK';
    badgeClass = 'risk-critical';
    riskScore = Math.max(75, workloadPressurePct);
    recommendedAction = `Start working now! Dedicate ${Math.ceil(remainingEffortHours)} hours without interruption today to ensure on-time delivery.`;
  } else if (availableHours <= 48 || workloadPressurePct >= 35 || remainingEffortHours >= 6) {
    riskLevel = 'MODERATE_RISK';
    badgeClass = 'risk-warning';
    riskScore = Math.max(45, workloadPressurePct);
    recommendedAction = `Pace yourself: allocate approx. ${Math.ceil(remainingEffortHours / 2)} hours today and finish remaining steps tomorrow.`;
  } else {
    riskLevel = 'SAFE';
    badgeClass = 'risk-safe';
    riskScore = Math.min(30, workloadPressurePct);
    recommendedAction = 'On track. Use the AI Task Breakdown to schedule 1 manageable micro-step per day.';
  }

  const timeDesc = availableHours < 24
    ? `in ${Math.max(1, Math.round(availableHours))} hour(s)`
    : `in ${Math.round(availableHours / 24)} day(s)`;

  const riskExplanation = riskLevel === 'HIGH_RISK'
    ? `HIGH RISK: Requires ${remainingEffortHours}h of remaining effort with only ${timeDesc} left (Workload Pressure: ${workloadPressurePct}%).`
    : riskLevel === 'MODERATE_RISK'
    ? `MODERATE RISK: Due ${timeDesc} with ${remainingEffortHours}h of work remaining (Workload Pressure: ${workloadPressurePct}%).`
    : `SAFE: On track. ${remainingEffortHours}h effort needed over ${timeDesc} (Workload Pressure: ${workloadPressurePct}%).`;

  return {
    riskLevel,
    riskScore,
    badgeClass,
    workloadPressurePct,
    remainingEffortHours,
    availableHours: Math.round(availableHours * 10) / 10,
    riskExplanation,
    recommendedAction
  };
}

module.exports = {
  calculateDeadlineRisk
};
