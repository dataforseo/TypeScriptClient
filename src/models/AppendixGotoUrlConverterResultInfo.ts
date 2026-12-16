export interface IAppendixGotoUrlConverterResultInfo   {
        
        /** *the original goto redirect URL you specified in the task* */
        goto?: string | undefined
        
        /** *the final destination URL the goto redirect points to* if the redirect cannot be resolved (for example, the link has expired), the field returns `null` */
        url?: string | undefined

    [key: string]: any;

    }

export class AppendixGotoUrlConverterResultInfo  implements IAppendixGotoUrlConverterResultInfo {

    
    /** *the original goto redirect URL you specified in the task* */

    goto?: string | undefined;

    
    /** *the final destination URL the goto redirect points to* if the redirect cannot be resolved (for example, the link has expired), the field returns `null` */

    url?: string | undefined;

    [key: string]: any;


    constructor(data?: IAppendixGotoUrlConverterResultInfo) {

    if (data) {
        for (var property in data) {
            if (data.hasOwnProperty(property))
                (<any>this)[property] = (<any>data)[property];
        }
    }

    }

    init(data?: any) {
        if (data) {
            for (var property in data) {
                if (data.hasOwnProperty(property))
                    this[property] = data[property];
            }
            this.goto = data["goto"];
            this.url = data["url"];
        }
    }

    static fromJS(data: any): AppendixGotoUrlConverterResultInfo {
        data = typeof data === 'object' ? data : {};


        let result = new AppendixGotoUrlConverterResultInfo();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["goto"] = this.goto;
        data["url"] = this.url;
        return data;
    }
}