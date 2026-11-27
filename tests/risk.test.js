const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateDeadlineRisk } = require('../server/utils/riskDetector');

test('Risk Detector - marks completed tasks as COMPLETED with 0 risk', () => {
  const task = {
    title: 'Completed Project',
    status: 'completed',
    deadline: new Date(Date.now() + 86400000).toISOString(),
    effortHours: 6
  };
  const result = calculateDeadlineRisk(task);
  assert.equal(result.riskLevel, 'COMPLETED');
  assert.equal(result.riskScore, 0);
  assert.equal(result.workloadPressurePct, 0);
});

test('Risk Detector - marks overdue tasks as OVERDUE with 100 risk score', () => {
  const task = {
    title: 'Overdue Assignment',
    status: 'pending',
    deadline: new Date(Date.now() - 3600000 * 4).toISOString(), // 4h ago
    effortHours: 3
  };
  const result = calculateDeadlineRisk(task);
  assert.equal(result.riskLevel, 'OVERDUE');
  assert.equal(result.riskScore, 100);
  assert.match(result.riskExplanation, /OVERDUE/i);
});

test('Risk Detector - flags tight deadlines with high effort as HIGH_RISK', () => {
  const task = {
    title: 'Final Exam Preparation',
    status: 'pending',
    deadline: new Date(Date.now() + 3600000 * 8).toISOString(), // 8h remaining
    effortHours: 6,
    subtasks: []
  };
  const result = calculateDeadlineRisk(task);
  assert.equal(result.riskLevel, 'HIGH_RISK');
  assert.ok(result.workloadPressurePct >= 65);
  assert.match(result.recommendedAction, /Start working now/i);
});

test('Risk Detector - flags distant deadlines with light effort as SAFE', () => {
  const task = {
    title: 'Reading Reflection',
    status: 'pending',
    deadline: new Date(Date.now() + 86400000 * 14).toISOString(), // 14 days
    effortHours: 2,
    subtasks: []
  };
  const result = calculateDeadlineRisk(task);
  assert.equal(result.riskLevel, 'SAFE');
  assert.ok(result.workloadPressurePct < 35);
});
