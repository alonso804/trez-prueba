import { PRIORITY, STATUS } from './constants';

export type Status = (typeof STATUS)[keyof typeof STATUS];

export type Priority = (typeof PRIORITY)[keyof typeof PRIORITY];
