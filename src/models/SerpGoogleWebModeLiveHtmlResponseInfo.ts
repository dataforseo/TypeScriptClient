import { SerpGoogleWebModeLiveHtmlTaskInfo, ISerpGoogleWebModeLiveHtmlTaskInfo } from "./SerpGoogleWebModeLiveHtmlTaskInfo";
import { BaseResponseInfo, IBaseResponseInfo } from "./BaseResponseInfo";


export interface ISerpGoogleWebModeLiveHtmlResponseInfo  extends IBaseResponseInfo    {
        
        /** *array of tasks* */
        tasks?: SerpGoogleWebModeLiveHtmlTaskInfo[] | undefined

    [key: string]: any;

    }

export class SerpGoogleWebModeLiveHtmlResponseInfo  extends BaseResponseInfo   implements ISerpGoogleWebModeLiveHtmlResponseInfo {

    
    /** *array of tasks* */

    tasks?: SerpGoogleWebModeLiveHtmlTaskInfo[] | undefined;

    [key: string]: any;


    constructor(data?: ISerpGoogleWebModeLiveHtmlResponseInfo) {
    super(data);

    }

    init(data?: any) {
        super.init(data);
        if (data) {
            for (var property in data) {
                if (data.hasOwnProperty(property))
                    this[property] = data[property];
            }
            if (Array.isArray(data["tasks"])) {
                this.tasks = [];
                for (let item of data["tasks"]) {
                    this.tasks.push(SerpGoogleWebModeLiveHtmlTaskInfo.fromJS(item));
                }
            }
        }
    }

    static fromJS(data: any): SerpGoogleWebModeLiveHtmlResponseInfo {
        data = typeof data === 'object' ? data : {};


        let result = new SerpGoogleWebModeLiveHtmlResponseInfo();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

         
        super.toJSON(data);
        
        
        data["tasks"] = null;
        if (Array.isArray(this.tasks)) {
            data["tasks"] = [];
            for (let item of this.tasks) {
                if (item && typeof item.toJSON === "function") {
                    data["tasks"].push(item?.toJSON());
                }
            }
        }
        return data;
    }
}