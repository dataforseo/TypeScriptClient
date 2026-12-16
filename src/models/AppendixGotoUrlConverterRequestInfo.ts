export interface IAppendixGotoUrlConverterRequestInfo   {
        
        /** *goto redirect URLs to resolve* **required field** an array of Google goto redirect URLs you want to convert into final destination URLs **Note:** you can specify up to 100 URLs in this array; goto redirect URLs that cannot be resolved (for example, expired links) are returned in the results with the `null` value in the `url` field */
        goto_urls?: string[] | undefined
        
        /** *user-defined task identifier* optional field *the character limit is 255* you can use this parameter to identify the task and match it with the result you will find the specified `tag` value in the `data` object of the response */
        tag?: string | undefined

    [key: string]: any;

    }

export class AppendixGotoUrlConverterRequestInfo  implements IAppendixGotoUrlConverterRequestInfo {

    
    /** *goto redirect URLs to resolve* **required field** an array of Google goto redirect URLs you want to convert into final destination URLs **Note:** you can specify up to 100 URLs in this array; goto redirect URLs that cannot be resolved (for example, expired links) are returned in the results with the `null` value in the `url` field */

    goto_urls?: string[] | undefined;

    
    /** *user-defined task identifier* optional field *the character limit is 255* you can use this parameter to identify the task and match it with the result you will find the specified `tag` value in the `data` object of the response */

    tag?: string | undefined;

    [key: string]: any;


    constructor(data?: IAppendixGotoUrlConverterRequestInfo) {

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
            this.goto_urls = data["goto_urls"];
            this.tag = data["tag"];
        }
    }

    static fromJS(data: any): AppendixGotoUrlConverterRequestInfo {
        data = typeof data === 'object' ? data : {};


        let result = new AppendixGotoUrlConverterRequestInfo();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["goto_urls"] = this.goto_urls;
        data["tag"] = this.tag;
        return data;
    }
}