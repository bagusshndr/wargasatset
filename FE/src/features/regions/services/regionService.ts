import { endpointService } from '../../shared/services/resourceService';

export const provinceService = endpointService('/regions/provinces');
export const cityService = endpointService('/regions/cities');
export const districtService = endpointService('/regions/districts');
export const villageService = endpointService('/regions/villages');
export const rwService = endpointService('/regions/rws');
export const rtService = endpointService('/regions/rts');
