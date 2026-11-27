/**
 * DeadlineShield Priority Engine (Frontend Client)
 * Replicates deterministic priority logic client-side for zero-latency UI updates
 */

window.DeadlineShieldPriority = (function () {
  function calculatePriority(task, referenceDate = new Date()) {
    const now = new Date(referenceDate);

    if (task.status === 'completed') {
      return {
        level: 'COMPLETED',
        score: 0,
        badgeClass: 'badge-completed',
        color: '#10B981',
        isOverdue: false,
        hoursRemaining: 0,
        daysRemaining: 0,
        explanation: `Task "${task.title}" is already completed! No urgent action required.`
      };
    }

    const deadline = new Date(task.deadline);
    if (isNaN(deadline.getTime())) {
      return {
        level: 'LOW',
        score: 10,
        badgeClass: 'badge-low',
        color: '#64748B',
        isOverdue: false,
        hoursRemaining: 999,
        daysRemaining: 40,
        explanation: 'No valid deadline specified. Assigned low priority.'
      };
    }

    const msRemaining = deadline.getTime() - now.getTime();
    const hoursRemaining = msRemaining / (1000 * 60 * 60);
    const daysRemaining = hoursRemaining / 24;

    const effortHours = Math.max(0.5, parseFloat(task.effortHours) || 2);
    const difficulty = (task.difficulty || 'Medium').toLowerCase();
    const category = (task.category || 'Assignment').toLowerCase();

    // OVERDUE CHECK
    if (hoursRemaining < 0) {
      const overdueHours = Math.abs(Math.round(hoursRemaining));
      const overdueDays = Math.floor(overdueHours / 24);
      const overdueText = overdueDays > 0 ? `${overdueDays} day(s)` : `${overdueHours} hour(s)`;

      return {
        level: 'CRITICAL',
        score: 100,
        badgeClass: 'badge-critical',
        color: '#EF4444',
        isOverdue: true,
        hoursRemaining,
        daysRemaining,
        explanation: `OVERDUE: Your ${task.course || 'course'} ${task.category || 'task'} was due ${overdueText} ago. Immediate submission or extension request recommended.`
      };
    }

    // Workload Pressure
    const availableHours = Math.max(hoursRemaining, 1);
    const effortRatio = Math.min(effortHours / availableHours, 1.0);

    const categoryWeights = {
      examination: 1.5,
      exam: 1.5,
      project: 1.4,
      assignment: 1.2,
      'lab work': 1.1,
      presentation: 1.25,
      other: 1.0
    };
    const catWeight = categoryWeights[category] || 1.1;

    const difficultyWeights = {
      hard: 1.4,
      medium: 1.1,
      easy: 0.9
    };
    const diffWeight = difficultyWeights[difficulty] || 1.1;

    // Base Urgency Points (0 - 55)
    let urgencyPoints = 0;
    if (hoursRemaining <= 12) {
      urgencyPoints = 55;
    } else if (hoursRemaining <= 24) {
      urgencyPoints = 48;
    } else if (hoursRemaining <= 48) {
      urgencyPoints = 35;
    } else if (hoursRemaining <= 72) {
      urgencyPoints = 25;
    } else if (hoursRemaining <= 168) {
      urgencyPoints = 15;
    } else {
      urgencyPoints = 5;
    }

    const effortPressurePoints = Math.round(effortRatio * 25);
    const bonusPoints = Math.round(((catWeight - 1.0) * 15) + ((diffWeight - 1.0) * 15));
    const score = Math.min(100, Math.max(5, urgencyPoints + effortPressurePoints + bonusPoints));

    let level = 'LOW';
    let badgeClass = 'badge-low';
    let color = '#3B82F6';

    if (hoursRemaining <= 24 || score >= 70 || (hoursRemaining <= 48 && effortHours >= 4)) {
      level = 'CRITICAL';
      badgeClass = 'badge-critical';
      color = '#DC2626';
    } else if (score >= 45 || hoursRemaining <= 72) {
      level = 'HIGH';
      badgeClass = 'badge-high';
      color = '#F59E0B';
    } else if (score >= 25 || hoursRemaining <= 168) {
      level = 'MEDIUM';
      badgeClass = 'badge-medium';
      color = '#2563EB';
    } else {
      level = 'LOW';
      badgeClass = 'badge-low';
      color = '#64748B';
    }

    const timeDesc = daysRemaining < 1
      ? `due in ${Math.max(1, Math.round(hoursRemaining))} hour(s)`
      : daysRemaining < 2
      ? 'due tomorrow'
      : `due in ${Math.round(daysRemaining)} days`;

    const coursePrefix = task.course ? `${task.course} ` : '';
    const explanation = `Your ${coursePrefix}${task.category || 'task'} is ${level} priority because it is ${timeDesc} and requires approximately ${effortHours} hour(s) of ${difficulty} effort.`;

    return {
      level,
      score,
      badgeClass,
      color,
      isOverdue: false,
      hoursRemaining,
      daysRemaining,
      explanation
    };
  }

  function calculateDeadlineRisk(task, referenceDate = new Date()) {
    const now = new Date(referenceDate);

    if (task.status === 'completed') {
      return {
        riskLevel: 'COMPLETED',
        riskScore: 0,
        badgeClass: 'risk-completed',
        color: '#10B981',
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
        color: '#3B82F6',
        workloadPressurePct: 0,
        remainingEffortHours: 0,
        availableHours: 999,
        riskExplanation: 'No deadline set. Risk is minimal.',
        recommendedAction: 'Set a deadline to enable risk protection.'
      };
    }

    const msRemaining = deadline.getTime() - now.getTime();
    const availableHours = msRemaining / (1000 * 60 * 60);

    if (availableHours <= 0) {
      const overdueHours = Math.abs(Math.round(availableHours));
      return {
        riskLevel: 'OVERDUE',
        riskScore: 100,
        badgeClass: 'risk-critical',
        color: '#EF4444',
        workloadPressurePct: 100,
        remainingEffortHours: parseFloat(task.effortHours) || 2,
        availableHours: 0,
        riskExplanation: `OVERDUE by ${overdueHours > 24 ? Math.floor(overdueHours / 24) + ' day(s)' : overdueHours + ' hour(s)'}!`,
        recommendedAction: 'Submit current work immediately or request a professor extension.'
      };
    }

    const effortHours = Math.max(0.5, parseFloat(task.effortHours) || 3);
    let progressRatio = 0;

    const milestones = task.subtasks || [];
    if (Array.isArray(milestones) && milestones.length > 0) {
      const completedCount = milestones.filter(m => m.status === 'completed').length;
      progressRatio = completedCount / milestones.length;
    } else if (task.status === 'in-progress') {
      progressRatio = 0.25;
    }

    const remainingEffortHours = Math.max(0.25, Math.round((effortHours * (1 - progressRatio)) * 10) / 10);
    const workloadPressurePct = Math.min(100, Math.round((remainingEffortHours / Math.max(availableHours, 0.5)) * 100));

    let riskLevel = 'SAFE';
    let badgeClass = 'risk-safe';
    let color = '#3B82F6';
    let riskScore = 15;
    let recommendedAction = '';

    if (availableHours <= 12 || workloadPressurePct >= 65 || (availableHours <= 24 && remainingEffortHours >= 4)) {
      riskLevel = 'HIGH_RISK';
      badgeClass = 'risk-critical';
      color = '#DC2626';
      riskScore = Math.max(75, workloadPressurePct);
      recommendedAction = `Start working now! Dedicate ${Math.ceil(remainingEffortHours)} hours without interruption today to submit on time.`;
    } else if (availableHours <= 48 || workloadPressurePct >= 35 || remainingEffortHours >= 6) {
      riskLevel = 'MODERATE_RISK';
      badgeClass = 'risk-warning';
      color = '#F59E0B';
      riskScore = Math.max(45, workloadPressurePct);
      recommendedAction = `Pace yourself: allocate approx. ${Math.ceil(remainingEffortHours / 2)} hours today and finish remaining steps tomorrow.`;
    } else {
      riskLevel = 'SAFE';
      badgeClass = 'risk-safe';
      color = '#10B981';
      riskScore = Math.min(30, workloadPressurePct);
      recommendedAction = 'On track. Use the AI Task Breakdown to schedule 1 manageable micro-step per day.';
    }

    const timeDesc = availableHours < 24
      ? `in ${Math.max(1, Math.round(availableHours))} hour(s)`
      : `in ${Math.round(availableHours / 24)} day(s)`;

    const riskExplanation = riskLevel === 'HIGH_RISK'
      ? `HIGH RISK: Needs ${remainingEffortHours}h remaining effort with only ${timeDesc} left (Workload Pressure: ${workloadPressurePct}%).`
      : riskLevel === 'MODERATE_RISK'
      ? `MODERATE RISK: Due ${timeDesc} with ${remainingEffortHours}h of work remaining (Workload Pressure: ${workloadPressurePct}%).`
      : `SAFE: On track. ${remainingEffortHours}h effort needed over ${timeDesc} (Workload Pressure: ${workloadPressurePct}%).`;

    return {
      riskLevel,
      riskScore,
      badgeClass,
      color,
      workloadPressurePct,
      remainingEffortHours,
      availableHours: Math.round(availableHours * 10) / 10,
      riskExplanation,
      recommendedAction
    };
  }

  return {
    calculatePriority,
    calculateDeadlineRisk
  };
})();
