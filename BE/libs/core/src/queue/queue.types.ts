export interface QueueJobPayload<T = unknown> {
  jobName: string;
  data: T;
  correlationId?: string;
}

