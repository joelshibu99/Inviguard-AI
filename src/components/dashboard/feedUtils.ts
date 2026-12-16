import { colors } from '../../theme/colors';
import type { DetectionLabel } from '../../types';

export type Percent = `${number}%`;

export function pct(value: number): Percent {
  return `${value}%`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function labelColor(label: DetectionLabel): string {
  switch (label) {
    case 'Normal':
      return colors.success;
    case 'Phone Usage':
      return colors.danger;
    default:
      return colors.warning;
  }
}

export function labelIcon(label: DetectionLabel): string {
  switch (label) {
    case 'Phone Usage':
      return 'phone-portrait-outline';
    case 'Passing Note':
      return 'document-text-outline';
    case 'Looking Around':
      return 'eye-outline';
    case 'Head Down':
      return 'arrow-down-circle-outline';
    default:
      return 'checkmark-circle-outline';
  }
}

export function formatConfidence(confidence: number): string {
  return `${Math.round(confidence * 100)}%`;
}
