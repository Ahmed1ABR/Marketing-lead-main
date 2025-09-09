import { AzureFunctionContext, AzureFunctionRequest } from './types';
export interface DemoFormData {
    fullName: string;
    companyName: string;
    country: string;
    phone: string;
    workEmail: string;
    products: string[];
}
export default function (context: AzureFunctionContext, req: AzureFunctionRequest): Promise<void>;
//# sourceMappingURL=demo-submit.d.ts.map