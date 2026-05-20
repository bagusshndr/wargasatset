import { endpointService } from '../../shared/services/resourceService';

export const dueTypeService = endpointService('/dues/due-types');
export const dueBillService = endpointService('/dues/bills');
export const duePaymentService = endpointService('/dues/payments');
