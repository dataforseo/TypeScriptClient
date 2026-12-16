export interface IAppendixAppendixDataInfo   {
        
        user_data?: number | undefined
        
        errors?: number | undefined
        
        goto_url_converter?: number | undefined
        
        status?: number | undefined
        
        test?: number | undefined

    [key: string]: any;

    }

export class AppendixAppendixDataInfo  implements IAppendixAppendixDataInfo {

    user_data?: number | undefined;

    errors?: number | undefined;

    goto_url_converter?: number | undefined;

    status?: number | undefined;

    test?: number | undefined;

    [key: string]: any;


    constructor(data?: IAppendixAppendixDataInfo) {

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
            this.user_data = data["user_data"];
            this.errors = data["errors"];
            this.goto_url_converter = data["goto_url_converter"];
            this.status = data["status"];
            this.test = data["test"];
        }
    }

    static fromJS(data: any): AppendixAppendixDataInfo {
        data = typeof data === 'object' ? data : {};


        let result = new AppendixAppendixDataInfo();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["user_data"] = this.user_data;
        data["errors"] = this.errors;
        data["goto_url_converter"] = this.goto_url_converter;
        data["status"] = this.status;
        data["test"] = this.test;
        return data;
    }
}