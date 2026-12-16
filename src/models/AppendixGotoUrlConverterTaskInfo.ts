import { AppendixGotoUrlConverterResultInfo, IAppendixGotoUrlConverterResultInfo } from "./AppendixGotoUrlConverterResultInfo";
import { BaseResponseTaskInfo, IBaseResponseTaskInfo } from "./BaseResponseTaskInfo";


export interface IAppendixGotoUrlConverterTaskInfo  extends IBaseResponseTaskInfo    {
        
        /** *array of results* contains the original `goto` redirect URLs along with the corresponding final destination URLs */
        result?: AppendixGotoUrlConverterResultInfo[] | undefined

    [key: string]: any;

    }

export class AppendixGotoUrlConverterTaskInfo  extends BaseResponseTaskInfo   implements IAppendixGotoUrlConverterTaskInfo {

    
    /** *array of results* contains the original `goto` redirect URLs along with the corresponding final destination URLs */

    result?: AppendixGotoUrlConverterResultInfo[] | undefined;

    [key: string]: any;


    constructor(data?: IAppendixGotoUrlConverterTaskInfo) {
    super(data);

    }

    init(data?: any) {
        super.init(data);
        if (data) {
            for (var property in data) {
                if (data.hasOwnProperty(property))
                    this[property] = data[property];
            }
            if (Array.isArray(data["result"])) {
                this.result = [];
                for (let item of data["result"]) {
                    this.result.push(AppendixGotoUrlConverterResultInfo.fromJS(item));
                }
            }
        }
    }

    static fromJS(data: any): AppendixGotoUrlConverterTaskInfo {
        data = typeof data === 'object' ? data : {};


        let result = new AppendixGotoUrlConverterTaskInfo();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

         
        super.toJSON(data);
        
        
        data["result"] = null;
        if (Array.isArray(this.result)) {
            data["result"] = [];
            for (let item of this.result) {
                if (item && typeof item.toJSON === "function") {
                    data["result"].push(item?.toJSON());
                }
            }
        }
        return data;
    }
}