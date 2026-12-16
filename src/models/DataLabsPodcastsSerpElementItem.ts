import { PodcastsElement, IPodcastsElement } from "./PodcastsElement";

/** @deprecated */

export interface IDataLabsPodcastsSerpElementItem   {
        
        /** historical SERPs and related data found in the database */
        items?: PodcastsElement[] | undefined

    [key: string]: any;

    }

/** @deprecated */
export class DataLabsPodcastsSerpElementItem  implements IDataLabsPodcastsSerpElementItem {

    
    /** historical SERPs and related data found in the database */

    items?: PodcastsElement[] | undefined;

    [key: string]: any;


    constructor(data?: IDataLabsPodcastsSerpElementItem) {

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
            if (Array.isArray(data["items"])) {
                this.items = [];
                for (let item of data["items"]) {
                    this.items.push(PodcastsElement.fromJS(item));
                }
            }
        }
    }

    static fromJS(data: any): DataLabsPodcastsSerpElementItem {
        data = typeof data === 'object' ? data : {};


        let result = new DataLabsPodcastsSerpElementItem();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["items"] = null;
        if (Array.isArray(this.items)) {
            data["items"] = [];
            for (let item of this.items) {
                if (item && typeof item.toJSON === "function") {
                    data["items"].push(item?.toJSON());
                }
            }
        }
        return data;
    }
}