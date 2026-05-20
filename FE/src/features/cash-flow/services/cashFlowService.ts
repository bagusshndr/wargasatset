import { endpointService } from '../../shared/services/resourceService';

export const cashCategoryService = endpointService('/cash-flow/categories');
export const cashTransactionService = endpointService('/cash-flow/transactions');
