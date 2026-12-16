/** @deprecated */

export interface IDataLabsGooglePostsSerpElementItem   {
        
        /** the identifier of the google_posts feature */
        posts_id?: string | undefined
        
        /** the additional feature of the review */
        feature?: string | undefined
        
        /** google-defined client id */
        cid?: string | undefined

    [key: string]: any;

    }

/** @deprecated */
export class DataLabsGooglePostsSerpElementItem  implements IDataLabsGooglePostsSerpElementItem {

    
    /** the identifier of the google_posts feature */

    posts_id?: string | undefined;

    
    /** the additional feature of the review */

    feature?: string | undefined;

    
    /** google-defined client id */

    cid?: string | undefined;

    [key: string]: any;


    constructor(data?: IDataLabsGooglePostsSerpElementItem) {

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
            this.posts_id = data["posts_id"];
            this.feature = data["feature"];
            this.cid = data["cid"];
        }
    }

    static fromJS(data: any): DataLabsGooglePostsSerpElementItem {
        data = typeof data === 'object' ? data : {};


        let result = new DataLabsGooglePostsSerpElementItem();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["posts_id"] = this.posts_id;
        data["feature"] = this.feature;
        data["cid"] = this.cid;
        return data;
    }
}